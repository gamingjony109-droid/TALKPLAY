(()=>{
const roles=['বাবু','পুলিশ','চোর','ডাকাত'],pts=[1000,800,400,600];
const box=document.createElement('div');box.id='pbox';
box.innerHTML='<button type="button" id="pStart">চিরকুট দিন</button><h2 id="pCard"></h2><p id="pMsg"></p><div id="pList"></div><p id="pScore" style="white-space:pre-line"></p>';
$('game').append(box);
const css=document.createElement('style');css.textContent='#game:not(.cp) #pbox{display:none}#game.cp #lbox,#game.cp #cbox,#game.cp #sbox,#game.cp #dbox{display:none}';document.head.append(css);
const tab=document.createElement('button');tab.type='button';tab.textContent='👮 চোর-পুলিশ রুম';
[...tabs.children].forEach(b=>b.addEventListener('click',()=>{$('game').classList.remove('cp');tab.style.outline='none'}));
tab.onclick=()=>{setMode(true);roomPrefix='tp-cp-';$('game').classList.remove('carrom','spy','daba');$('game').classList.add('cp');[...tabs.children].forEach(b=>b.style.outline='none');tab.style.outline='3px solid #ffd54a'};
tabs.append(tab);
let G=null;const score={};
function view(id){return{pl:G.pl,phase:G.phase,want:G.want,msg:G.msg,score:G.pl.map(p=>p.name+': '+(score[p.id]||0)).join('\n'),mine:G.role[id],roles:G.pl.map(p=>G.phase==='done'||G.role[p.id]<2?G.role[p.id]:null)}}
function sync(){Object.entries(conns).forEach(([id,c])=>c.send({cp:view(id)}));show(view(peer.id))}
function start(){if(!host)return alert('যে রুম খুলেছে সে শুরু করবে');if(st.list.length<4)return alert('চোর-পুলিশ খেলতে ৪ জন লাগবে');if(G&&G.phase!=='done')return;
const pl=st.list.slice(0,4).map(p=>({id:p.id,name:p.name})),deck=[0,1,2,3];for(let i=3;i;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
const role={};pl.forEach((p,i)=>role[p.id]=deck[i]);G={pl,role,phase:'order',want:0,msg:''};sync()}
function act(a,id){if(!G)return;
if(G.phase==='order'&&G.role[id]===0&&(a.want===2||a.want===3)){G.want=a.want;G.phase='guess'}
else if(G.phase==='guess'&&G.role[id]===1&&G.role[a.pick]>1){const ok=G.role[a.pick]===G.want;
G.pl.forEach(p=>{const r=G.role[p.id];score[p.id]=(score[p.id]||0)+(r===1?(ok?800:0):r===G.want?(ok?0:800):pts[r])});
G.phase='done';G.msg=ok?'✅ পুলিশ ঠিক ধরেছে!':'❌ পুলিশ ভুল করেছে!'}else return;sync()}
const emit=a=>host?act(a,peer.id):hostConn.send({cp:a});
function btn(t,a){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>emit(a);return b}
function show(v){$('pCard').textContent=v.mine===undefined?'আপনি দর্শক':'আপনার চিরকুট: '+roles[v.mine];
const known=v.pl.map((p,i)=>v.roles[i]===null?null:p.name+' = '+roles[v.roles[i]]).filter(Boolean).join(', ');
$('pMsg').textContent=(v.phase==='done'?v.msg:v.phase==='order'?'বাবু হুকুম দিচ্ছে':'পুলিশ '+roles[v.want]+' ধরো!')+' | '+known;
let list=[];if(v.phase==='order'&&v.mine===0)list=[btn('চোর ধরো',{want:2}),btn('ডাকাত ধরো',{want:3})];
if(v.phase==='guess'&&v.mine===1)list=v.pl.filter((p,i)=>v.roles[i]===null).map(p=>btn(p.name,{pick:p.id}));
$('pList').replaceChildren(...list);$('pScore').textContent=v.score}
$('pStart').onclick=start;window.cpAct=act;window.cpShow=show;
})();
tabs.style.display='grid';tabs.style.gridTemplateColumns='1fr 1fr';[...tabs.children].forEach(b=>b.style.margin='0');
