(()=>{
const nm=document.querySelector('#setup input:not([type=checkbox])'),main=document.querySelector('main');
const get=k=>{try{return localStorage.getItem(k)||''}catch{return''}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const css=document.createElement('style');
css.textContent='.tpi{position:absolute;top:10px;width:48px;height:48px;border-radius:50%;border:2px solid #ffd54a;background:#3d2080 center/cover;color:#fff;font-size:22px;padding:0;margin:0;z-index:20;box-shadow:0 3px 10px #0008}.tps{position:fixed;inset:0;background:#000a;z-index:60;display:flex;align-items:flex-end}.tps[hidden]{display:none}.tps>div{width:100%;max-width:480px;margin:auto auto 0;background:#2a1260;border-radius:22px 22px 0 0;padding:20px;text-align:center}.tpa{width:110px;height:110px;border-radius:50%;margin:8px auto;border:3px solid #ffd54a;background:#5a3a9a center/cover;display:flex;align-items:flex-end;justify-content:center;font-size:24px}';
document.head.append(css);
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const me=el('button','tpi','👤'),gear=el('button','tpi','⚙️');me.type=gear.type='button';me.style.left='10px';gear.style.right='10px';
const sheet=(title,html)=>{const s=el('div','tps','<div><h3>'+title+'</h3>'+html+'<button type="button" class="ok">ঠিক আছে</button></div>');s.hidden=true;s.onclick=e=>{if(e.target===s||e.target.className==='ok')s.hidden=true};main.append(s);return s};
const prof=sheet('আমার প্রোফাইল','<label class="tpa">📷<input type="file" accept="image/*" hidden></label><input class="tpn" placeholder="আপনার নাম" maxlength="20">');
const sett=sheet('সেটিং','<div class="lng"></div><button type="button" class="snd"></button>');
const av=prof.querySelector('.tpa'),file=prof.querySelector('[type=file]'),name2=prof.querySelector('.tpn');
const photo=()=>{const p=get('tpPhoto');if(!p)return;const u='url('+p+')';av.style.backgroundImage=me.style.backgroundImage=u;me.textContent=''};
nm.value=name2.value=get('tpName');photo();
name2.oninput=()=>{nm.value=name2.value;set('tpName',name2.value)};
nm.addEventListener('input',()=>{name2.value=nm.value;set('tpName',nm.value)});
file.onchange=async()=>{const f=file.files[0];if(!f)return;const b=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(b.width,b.height);c.width=c.height=200;c.getContext('2d').drawImage(b,(b.width-s)/2,(b.height-s)/2,s,s,0,0,200,200);set('tpPhoto',c.toDataURL('image/jpeg',.8));photo()};
const lb=$('langBox');if(lb)sett.querySelector('.lng').append(lb);
const snd=sett.querySelector('.snd'),label=()=>snd.textContent=get('tpMute')?'🔇 শব্দ বন্ধ':'🔊 শব্দ চালু';label();
snd.onclick=()=>{set('tpMute',get('tpMute')?'':'1');label()};
if(window.tok){const loud=window.tok;window.tok=(...a)=>{if(!get('tpMute'))loud(...a)}}
me.onclick=()=>prof.hidden=false;gear.onclick=()=>sett.hidden=false;
main.style.position='relative';main.append(me,gear);
})();
