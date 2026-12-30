(()=>{
const pairs=[['চা','কফি'],['আম','কাঁঠাল'],['কলম','পেন্সিল'],['নৌকা','জাহাজ'],['বালিশ','কম্বল'],['ঘড়ি','চশমা'],['ফুচকা','চটপটি'],['রিকশা','সাইকেল'],['ছাতা','রেইনকোট'],['মোবাইল','ল্যাপটপ'],['চামচ','কাঁটাচামচ'],['ফ্যান','এসি'],['চিরুনি','আয়না'],['বাঘ','সিংহ'],['ইলিশ','চিংড়ি']];
const box=document.createElement('div');box.id='sbox';
box.innerHTML='<button type="button" id="sStart">নতুন রাউন্ড</button><h2 id="sCard"></h2><p id="sMsg"></p><div id="sList"></div><button type="button" id="sVote">ভোট শুরু</button>';
$('game').append(box);
const css=document.createElement('style');css.textContent='#game:not(.spy) #sbox{display:none}#game.spy #lbox,#game.spy #cbox{display:none}';document.head.append(css);
const tab=document.createElement('button');tab.type='button';tab.textContent='🕵️ স্পাই রুম';
[...tabs.children].forEach(b=>b.addEventListener('click',()=>{$('game').classList.remove('spy');tab.style.outline='none'}));
tab.onclick=()=>{setMode(true);roomPrefix='tp-spy-';$('game').classList.remove('carrom');$('game').classList.add('spy');[...tabs.children].forEach(b=>b.style.outline='none');tab.style.outline='3px solid #ffd54a'};
tabs.append(tab);
let G=null;
const alive=()=>G.pl.filter(p=>!G.gone.includes(p.id));
function view(id){return{phase:G.phase,pl:G.pl,gone:G.gone,word:G.words[id===G.spy?1:0],spy:G.phase==='done'?G.spy:null,words:G.phase==='done'?G.words:null,voted:Object.keys(G.votes),msg:G.msg}}
function sync(){Object.entries(conns).forEach(([id,c])=>c.send({spy:view(id)}));show(view(peer.id))}
function start(){if(!host)return alert('যে রুম খুলেছে সে শুরু করবে');if(st.list.length<3)return alert('স্পাই খেলতে কমপক্ষে ৩ জন লাগবে');
const pl=st.list.map(p=>({id:p.id,name:p.name})),any=a=>a[Math.random()*a.length|0],pair=[...any(pairs)];if(Math.random()<.5)pair.reverse();
G={pl,spy:any(pl).id,words:pair,gone:[],phase:'talk',votes:{},msg:any(pl).name+' থেকে শুরু'};sync()}
function act(a,id){if(!G||(!a.open&&!alive().some(p=>p.id===id)))return;
if(a.open){if(id!==peer.id||G.phase!=='talk')return;G.phase='vote'}
else{if(G.phase!=='vote'||G.votes[id]||id===a.vote||!alive().some(p=>p.id===a.vote))return;G.votes[id]=a.vote;
if(alive().every(p=>G.votes[p.id]||!st.list.some(x=>x.id===p.id))){const n={};Object.values(G.votes).forEach(v=>n[v]=(n[v]||0)+1);const top=Math.max(...Object.values(n)),out=Object.keys(n).filter(k=>n[k]===top);
G.votes={};G.phase='talk';
if(out.length>1)G.msg='ভোট সমান, কেউ বাদ গেল না';
else{G.gone.push(out[0]);G.msg=G.pl.find(p=>p.id===out[0]).name+' বাদ';
if(out[0]===G.spy){G.phase='done';G.msg='🎉 স্পাই ধরা পড়েছে!'}else if(alive().length<=2){G.phase='done';G.msg='🕵️ স্পাই জিতে গেছে!'}else G.msg+=', সে স্পাই ছিল না'}}}
sync()}
const emit=a=>host?act(a,peer.id):hostConn.send({spy:a});
function show(v){const name=id=>(v.pl.find(p=>p.id===id)||{}).name,out=v.gone.includes(peer.id),live=v.pl.filter(p=>!v.gone.includes(p.id));
$('sCard').textContent='আপনার বস্তু: '+v.word;
$('sMsg').textContent=v.msg+'। '+(v.phase==='done'?'স্পাই ছিল '+name(v.spy)+' ('+v.words[1]+'), বাকিদের '+v.words[0]:(out?'আপনি বাদ পড়েছেন। ':'')+(v.phase==='talk'?'একে একে নিজের বস্তুর ইঙ্গিত দিন, নাম বলবেন না।':'কাকে সন্দেহ? ভোট '+v.voted.length+'/'+live.length));
$('sList').replaceChildren(...(v.phase==='vote'&&!out&&!v.voted.includes(peer.id)?live.filter(p=>p.id!==peer.id):[]).map(p=>{const b=document.createElement('button');b.type='button';b.textContent=p.name;b.onclick=()=>emit({vote:p.id});return b}));
$('sVote').hidden=!(host&&v.phase==='talk')}
$('sVote').hidden=true;$('sStart').onclick=start;$('sVote').onclick=()=>emit({open:1});
window.spyAct=act;window.spyShow=show;
})();
