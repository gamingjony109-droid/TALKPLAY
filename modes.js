lbox.id='lbox';
let roomPrefix;
const css=document.createElement('style');
css.textContent='#game:not(.ludo) #lbox{display:none}#game.ludo #who,#game.ludo #q,#game.ludo #pick,#game.ludo #next{display:none!important}';
document.head.append(css);
const tabs=document.createElement('div');tabs.style.cssText='display:flex;gap:8px';
const setMode=l=>{roomPrefix=l?'tp-ludo-':'sotti-sahos-';$('game').classList.toggle('ludo',l);[...tabs.children].forEach((b,i)=>b.style.outline=i===+l?'3px solid #ffd54a':'none')};
['😇 সত্যি-সাহস রুম','🎲 লুডু রুম'].forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>setMode(!!i);tabs.append(b)});
$('setup').prepend(tabs);setMode(location.search.includes('game=ludo'));
