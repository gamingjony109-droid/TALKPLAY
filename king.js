const kcss=document.createElement('style');
kcss.textContent='.krow{display:flex;justify-content:space-between;max-width:420px;margin:6px auto}.kseat{width:47%;border:3px solid;border-radius:12px;background:#0b3d91;color:#fff;font-size:13px;min-height:44px;overflow:hidden}.kseat video{width:100%;aspect-ratio:4/3;border:0;border-radius:0}.kseat.on{box-shadow:0 0 0 4px #7CFC00}#lNew{display:flex;gap:6px}#lNew button{flex:1;margin:0;padding:8px}';
document.head.append(kcss);
const kseats=LC.map(c=>{const d=document.createElement('div');d.className='kseat';d.style.borderColor=c;return d});
[[0,1,'before'],[3,2,'after']].forEach(([a,b,where])=>{const r=document.createElement('div');r.className='krow';r.append(kseats[a],kseats[b]);$('lBoard')[where](r)});
const kShow=ludoShow;
ludoShow=g=>{kShow(g);
const all=$('lBoard').children;
for(let r=6;r<9;r++)for(let c=6;c<9;c++){const s=all[r*15+c].style;s.background='conic-gradient(from 45deg,'+LC[2]+' 0 90deg,'+LC[3]+' 0 180deg,'+LC[0]+' 0 270deg,'+LC[1]+' 0)';s.backgroundSize='300% 300%';s.backgroundPosition=(c-6)*50+'% '+(r-6)*50+'%';s.border='0'}
for(const e of all)e.querySelectorAll('span').forEach(b=>{b.style.borderRadius='50% 50% 50% 0';b.style.transform='rotate(-45deg)';b.style.border='3px solid #fff';b.style.boxSizing='border-box'});
g.pl.forEach((p,i)=>{const s=kseats[p.col],f=$('v'+p.id);s.classList.toggle('on',i===g.turn);
let n=s.querySelector('b');if(!n){n=document.createElement('b');s.append(n)}n.textContent=p.name;
if(f&&f.parentNode!==s){s.prepend(f);const v=f.querySelector('video');v.play().catch(()=>{})}
if(f){const c=f.querySelector('figcaption');if(c)c.hidden=true}
if(i===g.turn){dice.style.fontSize='44px';dice.style.cursor='pointer';s.append(dice)}})};
dice.onclick=()=>$('lRoll').click();
kcss.textContent+='.kseat:not(:has(video)){visibility:hidden}.kseat video{aspect-ratio:16/10}';
kcss.textContent+='.kseat:not(:has(video)){visibility:hidden}.kseat video{aspect-ratio:16/10}';
