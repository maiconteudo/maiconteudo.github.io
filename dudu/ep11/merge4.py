# Ep.11 v4 Short — junta os logs das 4 páginas num sfx_v4.json para o mix11.py
# vozes: SÓ da página 'bar' · SFX: top + bot (mesmo relógio) + sofa (deslocado +CUT, pois a página sofa começa no corte)
import json
CUT=38.45
D={p:json.load(open(f'sfx4_{p}.json')) for p in('bar','top','bot','sofa')}
log=[x for x in D['bar']['log'] if x[0]=='voice']
for p,off in(('top',0),('bot',0),('sofa',CUT)):
    for x in D[p]['log']:
        if x[0]=='voice':continue
        y=list(x);y[1]=round(y[1]+off,3)
        if y[0]=='ring':y[0]='ring1'   # o toque para quando a mãe atende
        log.append(y)
log.sort(key=lambda x:x[1])
total=D['bar']['total']
json.dump({'log':log,'total':total,'marks':[['SH',0.42],['S8',CUT+0.42]]},open('sfx_v4.json','w'))
print(len(log),'eventos; total',round(total,2));print([ (x[0],x[1]) for x in log if x[0]!='tick'])
