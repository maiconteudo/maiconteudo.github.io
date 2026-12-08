#!/usr/bin/env python3
"""Pós-processa a thumb SEM texto do Ep.10 a partir da renderização + máscara (thumb10.js com MASKOUT):
fundo desfocado e escurecido, sombra suave atrás dos personagens, leve "pop" de cor nos personagens e
RECORTE transparente dos personagens (para o Maicon colocar texto/contorno/setas por cima ou por trás).

uso: thumb_compose.py BASE.png MASK.png SAIDA_PREFIXO [--blur 0.012] [--dark 0.78]
saídas: SAIDA.png (thumb plana) · SAIDA.jpg (q95, usada no Short) · SAIDA_recorte.png (RGBA) · SAIDA_fundo.png (fundo sem personagens)
(numpy + PIL; o desfoque é Gaussiano por FFT, com "convolução normalizada" para não vazar a cor dos personagens no fundo)"""
import sys
import numpy as np
from PIL import Image


def gblur(a, sigma):
    """Gaussiana por FFT (a: HxW ou HxWxC, float32) com espelhamento nas bordas."""
    sq = a.ndim == 2
    if sq:
        a = a[..., None]
    pad = int(sigma * 3) + 1
    p = np.pad(a, ((pad, pad), (pad, pad), (0, 0)), mode='reflect')
    h, w = p.shape[:2]
    fy = np.fft.fftfreq(h)[:, None]
    fx = np.fft.rfftfreq(w)[None, :]
    g = np.exp(-2 * np.pi ** 2 * sigma ** 2 * (fx ** 2 + fy ** 2)).astype(np.float32)
    out = np.empty_like(p)
    for c in range(p.shape[2]):
        out[..., c] = np.fft.irfft2(np.fft.rfft2(p[..., c]) * g, s=(h, w))
    out = out[pad:-pad, pad:-pad]
    return out[..., 0] if sq else out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    opt = {}
    for i, a in enumerate(sys.argv[1:]):
        if a.startswith('--'):
            opt[a[2:]] = float(sys.argv[1:][i + 1])
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    base_p, mask_p, out_p = args[0], args[1], args[2]
    blur_frac = opt.get('blur', 0.012)
    dark = opt.get('dark', 0.78)

    base = np.asarray(Image.open(base_p).convert('RGB'), dtype=np.float32) / 255
    mask = np.asarray(Image.open(mask_p).convert('RGB'), dtype=np.float32) / 255
    al = np.clip(mask.max(axis=2) * 1.15, 0, 1).astype(np.float32)      # alfa do personagem (a gota de suor é colorida: tolerância)
    h, w = al.shape
    big = max(h, w)
    sf = big * blur_frac

    # 1) preenche a área dos personagens com a cor do fundo vizinho (multi-escala, convolução normalizada)
    wgt = (1 - al).astype(np.float32)
    fill = None
    for s0 in (big * 0.08, big * 0.03, big * 0.009):
        num = gblur(base * wgt[..., None], s0)
        den = gblur(wgt, s0)[..., None]
        f = num / np.maximum(den, 1e-4)
        if fill is None:
            fill = f
        else:
            ok = np.clip((den - 0.04) / 0.2, 0, 1)
            fill = f * ok + fill * (1 - ok)
    filled = base * wgt[..., None] + fill * al[..., None]

    # 2) fundo: desfoque + escurecimento + vinheta + sombra suave dos personagens
    bg = gblur(filled, sf)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    r2 = ((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2
    vig = 1 - 0.20 * np.clip(r2 / 2, 0, 1)
    bg = bg * dark * vig[..., None]
    sh = np.roll(al, int(big * 0.010), axis=0)
    sh = gblur(sh, big * 0.008)
    bg_shadow = bg * (1 - 0.38 * sh[..., None])

    # 3) personagens com "pop" leve (contraste e saturação)
    ch = np.clip((base - 0.5) * 1.05 + 0.5, 0, 1)
    gray = ch.mean(axis=2, keepdims=True)
    ch = np.clip(gray + (ch - gray) * 1.10, 0, 1)

    out = ch * al[..., None] + bg_shadow * (1 - al[..., None])
    to8 = lambda a: np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)
    img = Image.fromarray(to8(out), 'RGB')
    img.save(out_p + '.png', optimize=True)
    img.save(out_p + '.jpg', quality=95, subsampling=0)
    Image.fromarray(np.dstack([to8(ch), to8(al)]), 'RGBA').save(out_p + '_recorte.png', optimize=True)
    Image.fromarray(to8(bg), 'RGB').save(out_p + '_fundo.png', optimize=True)
    print('ok', out_p, img.size)


if __name__ == '__main__':
    main()
