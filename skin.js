const dice=document.createElement('div');dice.style.cssText='font-size:80px;line-height:1;text-align:center;color:#fff';dice.textContent='🎲';
$('lRoll').before(dice);
let audio,lastMsg='';
function beep(f){try{audio=audio||new AudioContext();const o=audio.createOscillator(),v=audio.createGain();o.frequency.value=f;v.gain.value=.1;o.connect(v);v.connect(audio.destination);o.start();o.stop(audio.currentTime+.12)}catch{}}
const plainShow=ludoShow;
ludoShow=g=>{plainShow(g);const all=$('lBoard').children,at=(r,c)=>all[r*15+c];
$('lBoard').style.cssText+=';border:4px solid #ffd54a;border-radius:10px;overflow:hidden;color:#444';
[[0,0],[0,9],[9,9],[9,0]].forEach(([y,x],k)=>{for(let r=0;r<6;r++)for(let c=0;c<6;c++){const s=at(y+r,x+c).style;s.background=r&&c&&r<5&&c<5?'#fff':LC[k];s.borderColor=s.background}});
for(let r=6;r<9;r++)for(let c=6;c<9;c++)at(r,c).style.background='#ffd54a';
[[7,6],[6,7],[7,8],[8,7]].forEach(([r,c],k)=>at(r,c).style.background=LC[k]);
for(const e of all){const t=e.querySelectorAll('span');t.forEach(b=>{b.style.width=t.length>1?'48%':'78%';b.style.border='2px solid #fff';b.style.boxShadow='0 1px 3px #000'})}
const m=g.msg.match(/([1-6])$/);
if(m&&g.msg+g.turn!==lastMsg){dice.textContent='⚀⚁⚂⚃⚄⚅'[m[1]-1];dice.animate([{transform:'rotate(0) scale(.5)'},{transform:'rotate(360deg) scale(1)'}],400);beep(m[1]==='6'?880:440)}
lastMsg=g.msg+g.turn;if(g.won)beep(1200)};
