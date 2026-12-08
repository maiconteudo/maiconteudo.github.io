
/* ====================== TIMELINE ====================== */
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['cold',typeof cold!=='undefined'&&cold],['intro',typeof intro!=='undefined'&&intro],['p1',typeof p1!=='undefined'&&p1],['ch1',typeof ch1!=='undefined'&&ch1],['p2',typeof p2f!=='undefined'&&p2f],['p3',typeof p3!=='undefined'&&p3],['finale',typeof finale!=='undefined'&&finale]];
  await W(1.0);
  for(const [n,f] of ALL){if(!f)continue;if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
