(()=>{
const box=document.createElement('div');box.id='cbox';
box.innerHTML='<div id="cNew" style="display:flex;gap:6px"></div><p id="cMsg"></p><canvas id="cCan" width="600" height="600" style="width:100%;max-width:440px;touch-action:none;border-radius:12px"></canvas><input id="cPos" type="range" min="160" max="440" value="300" style="width:100%">';
$('game').append(box);
const css=document.createElement('style');css.textContent='#game:not(.carrom) #cbox{display:none}#game.carrom #lbox{display:none}';document.head.append(css);
const tab=document.createElement('button');tab.type='button';tab.textContent='🎯 ক্যারম রুম';
[...tabs.children].forEach(b=>b.addEventListener('click',()=>{$('game').classList.remove('carrom');tab.style.outline='none'}));
tab.onclick=()=>{setMode(true);roomPrefix='tp-carrom-';$('game').classList.add('carrom');[...tabs.children].forEach(b=>b.style.outline='none');tab.style.outline='3px solid #ffd54a'};
tabs.append(tab);
const ctx=$('cCan').getContext('2d'),P=[[45,45],[555,45],[555,555],[45,555]];
let G=null,busy=false,aim=null;
const rot=(x,y,k)=>{for(k=(k%4+4)%4;k--;)[x,y]=[600-y,x];return[x,y]};
const coin=(x,y,c)=>({x,y,vx:0,vy:0,c,r:c==='s'?21:15,out:false});
const seat=()=>G?G.pl.findIndex(p=>p.id===peer.id):-1;
const side=i=>G.pl.length===2?i*2:i;
const view=()=>seat()<0?0:side(seat());
function draw(){const circle=(x,y,r,f,s)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}ctx.strokeStyle=s||'#3a2410';ctx.lineWidth=2;ctx.stroke()};
const wood=(a,b,x,w)=>{const g=ctx.createLinearGradient(0,0,600,600);g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,a);ctx.fillStyle=g;ctx.fillRect(x,x,w,w)};wood("#4a2108","#8a4a1f",0,600);wood("#e8c588","#f8e2b2",22,556);ctx.strokeStyle="rgba(150,90,30,.18)";ctx.lineWidth=1;for(let i=30;i<578;i+=9){ctx.beginPath();ctx.moveTo(22,i);ctx.bezierCurveTo(200,i+6,400,i-6,578,i+2);ctx.stroke()}
P.forEach(([x,y])=>circle(x,y,26,'#111'));circle(300,300,85,null,'#a33');circle(300,300,18,null,'#a33');
for(let k=0;k<4;k++){for(const y of[488,512]){const a=rot(150,y,k),b=rot(450,y,k);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}for(const x of[150,450])circle(...rot(x,500,k),12,'#c0392b')}
if(!G)return;const v=view();
for(const o of G.coins){if(o.out)continue;const[x,y]=rot(o.x,o.y,-v),[hi,lo]={w:["#fffdf4","#cfb47e"],b:["#666","#050505"],q:["#ff7a7a","#8c0712"],s:["#e8f7ff","#1d6fbf"]}[o.c],g=ctx.createRadialGradient(x-o.r*.35,y-o.r*.35,2,x,y,o.r);g.addColorStop(0,hi);g.addColorStop(1,lo);ctx.save();ctx.shadowColor="rgba(0,0,0,.45)";ctx.shadowBlur=8;ctx.shadowOffsetY=4;circle(x,y,o.r,g,lo);ctx.restore();circle(x,y,o.r*.7,null,"rgba(120,90,50,.55)");circle(x,y,o.r*.4,null,"rgba(120,90,50,.55)")}
if(aim){const[x,y]=rot(G.coins[0].x,G.coins[0].y,-v);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...aim);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke()}}
function show(g){G=g;window.knock&&knock(g);const p=G.pl[G.turn],left=c=>G.coins.filter(o=>o.c===c&&!o.out).length;
$('cMsg').textContent=G.msg+' | সাদা বাকি '+left('w')+', কালো বাকি '+left('b')+(G.over?'':' | চাল: '+p.name+(G.turn%2?' (কালো)':' (সাদা)'));draw()}
const send=()=>{Object.values(conns).forEach(c=>c.send({carrom:G}));show(G)};
function place(x){const s=G.coins[0];[s.x,s.y]=rot(x,500,side(G.turn));s.vx=s.vy=0;s.out=false}
function start(n){if(!host)return alert('যে রুম খুলেছে সে শুরু করবে');if(st.list.length<n)return alert('রুমে '+n+' জন লাগবে');
const coins=[coin(0,0,'s'),coin(300,300,'q')];
for(let i=0;i<6;i++){const a=i*Math.PI/3;coins.push(coin(300+31*Math.cos(a),300+31*Math.sin(a),i%2?'b':'w'))}
for(let i=0;i<12;i++){const a=i*Math.PI/6;coins.push(coin(300+62*Math.cos(a),300+62*Math.sin(a),i%2?'b':'w'))}
busy=false;G={pl:st.list.slice(0,n).map(p=>({id:p.id,name:p.name})),turn:0,coins,queen:null,msg:'খেলা শুরু',over:false};place(300);send()}
function step(){for(let k=0;k<4;k++){const a=G.coins.filter(o=>!o.out);
for(const o of a){o.x+=o.vx/4;o.y+=o.vy/4;const v=Math.hypot(o.vx,o.vy),f=v?Math.max(0,v-.035)/v:0;o.vx*=f;o.vy*=f;
if(P.some(([x,y])=>Math.hypot(o.x-x,o.y-y)<28)){o.out=true;o.vx=o.vy=0;G.got.push(o.c);continue}
for(const[p,s]of[['x','vx'],['y','vy']]){const lo=22+o.r,hi=578-o.r;if(o[p]<lo||o[p]>hi){o[p]=o[p]<lo?lo:hi;o[s]*=-.85}}}
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const A=a[i],B=a[j];if(A.out||B.out)continue;const dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy),m=A.r+B.r;if(!d||d>=m)continue;
const nx=dx/d,ny=dy/d,ma=A.r*A.r,mb=B.r*B.r,push=(m-d)/2;A.x-=nx*push;A.y-=ny*push;B.x+=nx*push;B.y+=ny*push;
const rel=(A.vx-B.vx)*nx+(A.vy-B.vy)*ny;if(rel>0){const J=1.95*rel/(1/ma+1/mb);A.vx-=J*nx/ma;A.vy-=J*ny/ma;B.vx+=J*nx/mb;B.vy+=J*ny/mb}}}
return G.coins.some(o=>!o.out&&(o.vx||o.vy))}
function back(c){const o=G.coins.find(o=>o.c===c&&o.out);if(o){o.out=false;o.x=o.y=300;o.vx=o.vy=0;while(G.coins.some(q=>q!==o&&!q.out&&Math.hypot(q.x-o.x,q.y-o.y)<31))o.x+=7}}
function end(){busy=false;const t=G.turn%2,mine='wb'[t],foul=G.got.includes('s');let again=G.got.includes(mine)&&!foul;G.msg='';
if(G.got.includes('q'))G.queen={team:t,wait:true,seat:G.turn};
const q=G.queen;if(q&&q.wait&&q.seat===G.turn){if(again){q.wait=false;G.msg='রানি পেল!'}else if(G.got.includes('q')&&!foul){again=true;G.msg='রানি কভার করুন'}else{G.queen=null;back('q');G.msg='রানি ফেরত'}}
if(foul){back(mine);G.msg+=' ফাউল!'}
for(const k of[0,1]){const c='wb'[k];if(G.coins.some(o=>o.c===c&&!o.out))continue;
if(G.queen&&!G.queen.wait){G.over=true;G.msg='🏆 '+G.pl.filter((_,i)=>i%2===k).map(p=>p.name).join(' ও ')+' জিতেছে!'}else{back(c);again=false;G.msg='আগে রানি নিতে হবে'}break}
if(!again&&!G.over)G.turn=(G.turn+1)%G.pl.length;place(300);send()}
function act(a,id){if(!G||G.over||busy||G.pl[G.turn].id!==id)return;
const x=Math.min(440,Math.max(160,+a.x||300));place(x);
if(a.vx===undefined)return send();
const s=G.coins[0],v=Math.hypot(a.vx,a.vy);if(!v)return;const k=Math.min(1,22/v);[s.vx,s.vy]=[a.vx*k,a.vy*k];
busy=true;G.got=[];let n=0;const tick=setInterval(()=>{const moving=step();if(++n%3===0)send();if(!moving||n>900){clearInterval(tick);end()}},16)}
const emit=a=>host?act(a,peer.id):hostConn.send({carrom:a});
const myTurn=()=>G&&!G.over&&G.pl[G.turn].id===peer.id;
const at=e=>{const r=$('cCan').getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
$('cPos').oninput=()=>{if(myTurn())emit({x:+$('cPos').value})};
$('cCan').onpointerdown=e=>{if(myTurn()){$('cCan').setPointerCapture(e.pointerId);aim=at(e);draw()}};
$('cCan').onpointermove=e=>{if(aim){aim=at(e);draw()}};
$('cCan').onpointerup=e=>{if(!aim)return;aim=null;const s=G.coins[0],[sx,sy]=rot(s.x,s.y,-view()),[x,y]=at(e),dx=(x-sx)/11,dy=(y-sy)/11;
if(Math.hypot(dx,dy)<2)return draw();const v=view(),a=rot(300+dx,300+dy,v);emit({x:+$('cPos').value,vx:a[0]-300,vy:a[1]-300})};
[[2,'১ বনাম ১'],[4,'২ বনাম ২']].forEach(([n,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>start(n);$('cNew').append(b)});
window.carromAct=act;window.carromShow=show;draw();
})();
