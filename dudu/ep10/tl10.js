(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['S0',S0],['S1',S1],['S2',S2],['S3',S3],['S4',S4],['S5',S5],['S6',S6],['S7',S7],['S8',S8],['S9',S9],['S10',S10],['S10b',S10b],['S10c',S10c],['S10d',S10d],['S11',S11]];
  window.__only=only.length>0;
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
