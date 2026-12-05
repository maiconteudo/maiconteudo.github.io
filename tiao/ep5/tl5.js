(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['s0',s0],['s1',s1],['s2',s2],['s3',s3]];
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
