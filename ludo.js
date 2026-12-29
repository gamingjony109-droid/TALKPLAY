const LC=['#ee3333','#22aa44','#eeb400','#2277dd'],LN=['লাল','সবুজ','হলুদ','নীল'];
const track=[];
[[6,1,0,1,5],[5,6,-1,0,6],[0,7,0,1,2],[1,8,1,0,5],[6,9,0,1,6],[7,14,1,0,2],[8,13,0,-1,5],[9,8,1,0,6],[14,7,0,-1,2],[13,6,-1,0,5],[8,5,0,-1,6],[7,0,-1,0,2]].forEach(([r,c,a,b,n])=>{for(let i=0;i<n;i++)track.push([r+a*i,c+b*i])});
const lane=[i=>[7,1+i],i=>[1+i,7],i=>[7,13-i],i=>[13-i,7]],yard=[[2,2],[2,11],[11,11],[11,2]];
const spot=(col,p,i)=>p<0?[yard[col][0]+(i>>1),yard[col][1]+i%2]:p<51?track[(col*13+p)%52]:p<56?lane[col](p-51):[7,7];
let G=null;
const lbox=document.createElement('div');
lbox.innerHTML='<h3>🎲 লুডু</h3><div id="lNew"></div><p id="lMsg"></p><div id="lBoard" style="display:grid;grid-template-columns:repeat(15,1fr);max-width:420px;margin:auto;background:#fff"></div><button type="button" id="lRoll">ছক্কা চালুন</button>';
$('game').append(lbox);
[2,3,4].forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n+' জন';b.onclick=()=>{if(!host)return alert('যে রুম খুলেছে সে শুরু করবে');if(st.list.length<n)return alert('রুমে '+n+' জন লাগবে');const cols=n===2?[0,2]:[0,1,2,3].slice(0,n);G={pl:st.list.slice(0,n).map((p,i)=>({id:p.id,name:p.name,col:cols[i],t:[-1,-1,-1,-1]})),turn:0,die:0,msg:'খেলা শুরু'};sync()};$('lNew').append(b)});
function sync(){Object.values(conns).forEach(c=>c.send({ludo:G}));ludoShow(G)}
const can=(p,i,d)=>p.t[i]<0?d===6:p.t[i]+d<=56;
function next(){G.turn=(G.turn+1)%G.pl.length;G.die=0}
function ludoAct(a,id){if(!G||G.won)return;const p=G.pl[G.turn];
if(a.skip){if(id===peer.id&&!st.list.some(x=>x.id===p.id)){next();sync()}return}
if(p.id!==id)return;
if(a.roll&&!G.die){const d=1+Math.random()*6|0;G.die=d;G.msg=p.name+' পেল '+d;if(!p.t.some((_,i)=>can(p,i,d)))next();return sync()}
const i=a.move;if(!G.die||!(i>=0&&i<4)||!can(p,i,G.die))return;const d=G.die;p.t[i]=p.t[i]<0?0:p.t[i]+d;
let cut=false;if(p.t[i]<51){const s=(p.col*13+p.t[i])%52;if(s%13!==0&&s%13!==8)G.pl.forEach(q=>{if(q!==p)q.t.forEach((v,j)=>{if(v>=0&&v<51&&(q.col*13+v)%52===s){q.t[j]=-1;cut=true}})})}
if(p.t.every(v=>v===56)){G.won=true;G.msg='🏆 '+p.name+' জিতেছে!'}else if(d===6||cut)G.die=0;else next();sync()}
const ludoSend=a=>{if(host){if(a.roll&&G&&!st.list.some(x=>x.id===G.pl[G.turn].id))ludoAct({skip:1},peer.id);ludoAct(a,peer.id)}else hostConn.send({ludo:a})};
$('lRoll').onclick=()=>ludoSend({roll:1});
function ludoShow(g){G=g;const cells=[];for(let r=0;r<15;r++)for(let c=0;c<15;c++){const e=document.createElement('div');e.style.cssText='aspect-ratio:1;border:1px solid #ccc;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;overflow:hidden;min-width:0';
const q=r<6&&c<6?0:r<6&&c>8?1:r>8&&c>8?2:r>8&&c<6?3:-1;if(q>=0)e.style.background=LC[q]+'55';cells.push(e)}
const at=([r,c])=>cells[r*15+c];
for(let k=0;k<4;k++){at(track[k*13]).style.background=LC[k]+'99';at(track[k*13+8]).textContent='★';for(let i=0;i<5;i++)at(lane[k](i)).style.background=LC[k]+'99'}
g.pl.forEach(p=>p.t.forEach((v,i)=>{const mine=p.id===peer.id&&g.pl[g.turn].id===peer.id&&g.die&&!g.won&&can(p,i,g.die);const b=document.createElement('span');b.style.cssText='display:block;width:45%;aspect-ratio:1;border-radius:50%;background:'+LC[p.col]+';border:1px solid #000';const e=at(spot(p.col,v,i));e.append(b);if(mine){e.style.outline='3px solid #000';e.onclick=()=>ludoSend({move:i})}}));
$('lBoard').replaceChildren(...cells);const p=g.pl[g.turn];
$('lMsg').textContent=g.msg+(g.won?'':' | চাল: '+p.name+' ('+LN[p.col]+')'+(g.die?' গুটি বাছুন':''));$('lRoll').disabled=g.won||p.id!==peer.id&&!host||!!g.die}
