const off=document.createElement('button');off.type='button';off.textContent='📱 এই ফোনেই খেলুন (net ছাড়া)';$('setup').append(off);
const game1=()=>roomPrefix==='tp-ludo-'?'l':roomPrefix==='tp-carrom-'?'c':'';
const check=()=>off.hidden=!game1();
$('setup').addEventListener('click',()=>setTimeout(check));check();
off.onclick=()=>{const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;background:#2a1260;display:flex;flex-direction:column';
const x=document.createElement('button');x.type='button';x.textContent='✕ বন্ধ';x.style.margin='4px';x.onclick=()=>w.remove();
const f=document.createElement('iframe');f.src='offline.html?g='+game1();f.style.cssText='flex:1;border:0;width:100%';w.append(x,f);document.body.append(w)};
if(navigator.serviceWorker)navigator.serviceWorker.register('sw.js');
