(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const FULL=[['S0',S0],['S1',S1],['S2',S2],['S3',S3],['S3b',S3b],['S4',S4],['S5',S5],['S5b',S5b],['S6',S6],['S7',S7],['S8',S8],['S9',S9],['S10',S10],['S10b',S10b],['S10c',S10c],['S10d',S10d],['S10e',S10e],['S10f',S10f],['S10g',S10g],['S10h',S10h],['S10i',S10i],['S11',S11]];
  /* Short (≤2:58): os 4 piores truques (fundo, provinha, oferta, caixa) + a virada da mãe; ?drop=S2,... tira cenas se a voz real estourar o tempo */
  const QS=new URLSearchParams(location.search),lst=k=>(QS.get(k)||'').split(',').filter(Boolean);
  const SHORTLIST=['S0','S1','S4','S5','S8','S9','S10','S10c','S10d','S11'].concat(lst('add'));   /* ?add=S2 põe o "pão no fundo" de volta; ?drop=S10d tira cenas */
  const ALL=SHORT?FULL.filter(([n])=>SHORTLIST.includes(n)&&!lst('drop').includes(n)):FULL;
  window.__only=only.length>0;
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
