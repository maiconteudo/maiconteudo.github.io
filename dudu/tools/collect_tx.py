#!/usr/bin/env python3
"""Coleta os WAVs do Speko mapeando FALA -> arquivo pelo transcript da sessão (robusto: não depende da ordem).
uso: collect_tx.py SPOKEN_JSON OUT_DIR [TRANSCRIPT_JSONL]
SPOKEN_JSON = lista [{id,role,voice,text}] (texto FALADO; pode diferir do legendado).
Para cada fala procura a ÚLTIMA chamada audio_synthesize com o mesmo texto+voz e copia o blob .wav resultante para OUT_DIR/ID.wav.
Resultados grandes viram arquivos .txt (JSON [{type,text}]) cujo 1º item traz 'saved to ...wav'; resultados pequenos vêm inline."""
import json, re, sys, os, shutil, glob

spoken = json.load(open(sys.argv[1]))
out = sys.argv[2]
tx = sys.argv[3] if len(sys.argv) > 3 else glob.glob('/root/.claude/projects/-home-user-maiconteudo-github-io/*.jsonl')[0]
os.makedirs(out, exist_ok=True)

calls = {}      # tool_use_id -> (order, text, voice)
results = {}    # tool_use_id -> wav path
order = 0
WAV = re.compile(r'saved to (\S+\.(?:wav|mp3))')
TXT = re.compile(r'saved to (\S+\.txt)')

def blocks_text(c):
    if isinstance(c, str):
        return c
    if isinstance(c, list):
        return '\n'.join(b.get('text', '') for b in c if isinstance(b, dict))
    return ''

with open(tx) as f:
    for line in f:
        if 'audio_synthesize' not in line and 'tool_result' not in line:
            continue
        try:
            d = json.loads(line)
        except Exception:
            continue
        m = d.get('message') or {}
        c = m.get('content')
        if not isinstance(c, list):
            continue
        for b in c:
            if not isinstance(b, dict):
                continue
            if b.get('type') == 'tool_use' and str(b.get('name', '')).endswith('audio_synthesize'):
                inp = b.get('input') or {}
                body = inp.get('body') or inp   # o schema do Speko mudou: texto/voz ora em input.body, ora direto em input
                order += 1
                calls[b['id']] = (order, body.get('text'), body.get('voice'))
            elif b.get('type') == 'tool_result' and b.get('tool_use_id') in calls:
                t = blocks_text(b.get('content'))
                mw = WAV.search(t)
                wav = None
                if mw and 'blob' in mw.group(1):
                    wav = mw.group(1)
                else:
                    mt = TXT.search(t)
                    if mt and os.path.exists(mt.group(1)):
                        try:
                            j = json.load(open(mt.group(1)))
                            mw2 = WAV.search(j[0]['text'])
                            if mw2:
                                wav = mw2.group(1)
                        except Exception:
                            pass
                if wav:
                    results[b['tool_use_id']] = wav

by_key = {}
for tid, (o, text, voice) in calls.items():
    if tid in results:
        k = (text, voice)
        if k not in by_key or by_key[k][0] < o:
            by_key[k] = (o, results[tid])

miss = []
for s in spoken:
    k = (s['text'], s['voice'])
    if k in by_key and os.path.exists(by_key[k][1]):
        shutil.copy(by_key[k][1], f"{out}/{s['id']}.wav")
    else:
        miss.append(s['id'])
print(len(calls), 'chamadas;', len(results), 'resultados;', len(spoken) - len(miss), '/', len(spoken), 'coletadas')
if miss:
    print('FALTAM:', ' '.join(miss))
    sys.exit(1)
