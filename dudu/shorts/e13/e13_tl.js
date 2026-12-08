(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const qs=new URLSearchParams(location.search);
  const only=(qs.get('only')||'').split(',').filter(Boolean);
  const ALL={TH:THUMB,T13,C1,C2,C3,C4,EP,TL1,TL2,TL3,CTA_A:typeof CTA_A!=='undefined'?CTA_A:async()=>{},CTA_B:typeof CTA_B!=='undefined'?CTA_B:async()=>{},CTA_C:typeof CTA_C!=='undefined'?CTA_C:async()=>{},CTA_D:typeof CTA_D!=='undefined'?CTA_D:async()=>{}};
  /* partes: Short A = prólogo + Cap.1 · B = Cap.2 · C = Cap.3 · D = Cap.4 · LONG = tudo (horizontal) */
  const PARTS={TH:['TH'],SA:['T13','C1','CTA_A'],SB:['C2','CTA_B'],SC:['C3','CTA_C'],SD:['C4','CTA_D'],LONG:['T13','C1','TL1','C2','TL2','C3','TL3','C4','EP']};
  const seq=qs.get('part')?PARTS[qs.get('part')]:(only.length?only:['T13']);
  window.__only=!!(qs.get('part')||only.length);
  await W(.4);
  for(const n of seq){await S(n,ALL[n]);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
