(()=>{
const nm=document.querySelector('#setup input:not([type=checkbox])');
const get=k=>{try{return localStorage.getItem(k)||''}catch{return''}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const btn=document.createElement('button');btn.type='button';btn.textContent='⚙️ প্রোফাইল';
const panel=document.createElement('div');panel.hidden=true;panel.style.textAlign='center';
panel.innerHTML='<img alt="" style="width:110px;height:110px;border-radius:50%;object-fit:cover;background:#5a3a9a"><br><label style="display:block;margin:8px">📷 ছবি দিন<input type="file" accept="image/*" hidden></label><input placeholder="আপনার নাম" maxlength="20">';
const img=panel.querySelector('img'),file=panel.querySelector('[type=file]'),name2=panel.querySelector('input:not([type=file])');
const show=()=>{const p=get('tpPhoto');if(p)img.src=p};
nm.value=name2.value=get('tpName');show();
name2.oninput=()=>{nm.value=name2.value;set('tpName',name2.value)};
nm.addEventListener('input',()=>{name2.value=nm.value;set('tpName',nm.value)});
file.onchange=async()=>{const f=file.files[0];if(!f)return;const b=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(b.width,b.height);c.width=c.height=200;c.getContext('2d').drawImage(b,(b.width-s)/2,(b.height-s)/2,s,s,0,0,200,200);set('tpPhoto',c.toDataURL('image/jpeg',.8));show()};
const lb=$('langBox');if(lb)panel.append(lb);
btn.onclick=()=>panel.hidden=!panel.hidden;
$('setup').prepend(btn,panel);
})();
