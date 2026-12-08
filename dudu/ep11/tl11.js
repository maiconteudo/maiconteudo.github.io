(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const QS0=new URLSearchParams(location.search),V3=QS0.get('v3')==='1';
  const V4=QS0.get('v4')==='1';const V4S=QS0.get('v4s')==='1';const FULL=V4S?[['SH',SHORT4]]:V4?[['KP',KP4],['AP',AP4],['LN',LINE4]]:V3?[['PT',PONTE],['S0',S0B]]:[['S0',S0]];
  /* Short (≤2:58): ver ROTEIRO.md (S0, S1, S2, S4, S6, S8–S9, S10); ?drop=… tira cenas se a voz real estourar o tempo */
  const QS=new URLSearchParams(location.search),lst=k=>(QS.get(k)||'').split(',').filter(Boolean);
  const SHORTLIST=['S0','PT'].concat(lst('add'));
  const ALL=SHORT?FULL.filter(([n])=>SHORTLIST.includes(n)&&!lst('drop').includes(n)):FULL;
  window.__only=only.length>0;
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
