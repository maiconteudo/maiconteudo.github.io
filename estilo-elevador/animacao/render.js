// Renderiza a cena em vídeo (sem áudio): node render.js saida_silenciosa.mp4
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{
 const out=process.argv[2]||'cena_sem_audio.mp4';
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+path.resolve(__dirname,'index.html'));
 const TL=await p.evaluate(()=>window.TL);fs.writeFileSync(path.resolve(__dirname,'timeline.json'),JSON.stringify(TL));
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(TL.fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',out],{stdio:['pipe','inherit','inherit']});
 const n=Math.round(TL.dur*TL.fps);
 for(let i=0;i<n;i++){
  await p.evaluate(t=>window.drawFrame(t),i/TL.fps);
  const buf=await p.locator('#c').screenshot({type:'jpeg',quality:93});
  if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%240===0)console.log('frame',i,'/',n);
 }
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('ok',out);
})();
