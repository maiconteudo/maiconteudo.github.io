// Compõe UM quadro 1080×1920 da tela dividida: painel de cima + painel de baixo + faixa central + legenda (amostra para aprovação).
// uso: node pane_compose.js top.jpg bottom.jpg out.png ["legenda com *destaque*"] [fontsDir]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{
 const [top,bot,out,cap,fd]=process.argv.slice(2);const fonts=path.resolve(fd||'fonts');
 const b64=f=>'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64');
 const capH=(cap||'').replace(/\*([^*]+)\*/g,'<i>$1</i>');
 const html=`<!DOCTYPE html><html><head><meta charset=utf-8><link href="file://${fonts}/fonts.css" rel="stylesheet"><style>
 *{box-sizing:border-box}html,body{margin:0;background:#000}
 #f{position:relative;width:360px;height:640px;overflow:hidden;font-family:"Fredoka",system-ui,sans-serif}
 img{position:absolute;left:0;width:360px;height:300px;display:block}
 #seam{position:absolute;left:0;right:0;top:300px;height:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(90deg,#7a2a1c,#1c2a52);color:#fff;font-weight:700;box-shadow:0 0 0 1.5px #fff3}
 #lab{font-size:9.5px;letter-spacing:.08em;opacity:.92;line-height:1.1;margin-top:2px}
 #seam b{color:#ffe14d}#seam u{text-decoration:none;opacity:.8}
 #cap{font-size:20px;line-height:1.05;white-space:nowrap;text-align:center;color:#fff;font-weight:700;text-shadow:0 0 3px #000,0 0 3px #000,0 2px 0 #000,0 -2px 0 #000,2px 0 0 #000,-2px 0 0 #000}
 #cap i{font-style:normal;color:#ffe14d}</style></head><body><div id=f>
 <img src="${b64(top)}" style="top:0"><img src="${b64(bot)}" style="top:340px">
 <div id=seam><div id=lab><u>MESMO NATAL</u> · <u>RELÓGIO REAL</u> <b>1,0×</b></div>${cap?`<div id=cap>${capH}</div>`:'<div id=cap>&nbsp;</div>'}</div></div></body></html>`;
 const tmp=path.resolve(out+'.html');fs.writeFileSync(tmp,html);
 const br=await chromium.launch({args:['--allow-file-access-from-files']});const pg=await br.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});
 await pg.goto('file://'+tmp);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);
 await pg.screenshot({path:out});await br.close();fs.unlinkSync(tmp);console.log('ok',out);
})();
