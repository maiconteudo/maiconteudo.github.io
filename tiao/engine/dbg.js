// uso: Q="?only=cold" node dbg.js T "expr"
const {chromium}=require('playwright');
(async()=>{const T=+process.argv[2],ex=process.argv[3];
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:640,height:360}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;});
 await p.goto('file://'+__dirname+'/index.html'+(process.env.Q||''));await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(500);
 let n=Math.round(T*30);while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
 console.log(JSON.stringify(await p.evaluate(ex)));await b.close();})();
