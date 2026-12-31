(()=>{
const lib=document.createElement('script');lib.src='https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js';document.head.append(lib);
const box=document.createElement('div');box.id='dbox';
box.innerHTML='<button type="button" id="dStart">নতুন খেলা</button><p id="dMsg"></p><div id="dBoard" style="display:grid;grid-template-columns:repeat(8,1fr);max-width:440px;margin:auto;border:8px solid #6b3e1e;border-radius:8px"></div>';
$('game').append(box);
const css=document.createElement('style');css.textContent='#game:not(.daba) #dbox{display:none}#game.daba #lbox,#game.daba #cbox,#game.daba #sbox{display:none}';document.head.append(css);
const tab=document.createElement('button');tab.type='button';tab.textContent='♟️ দাবা রুম';
[...tabs.children].forEach(b=>b.addEventListener('click',()=>{$('game').classList.remove('daba');tab.style.outline='none'}));
tab.onclick=()=>{setMode(true);roomPrefix='tp-daba-';$('game').classList.remove('carrom','spy');$('game').classList.add('daba');[...tabs.children].forEach(b=>b.style.outline='none');tab.style.outline='3px solid #ffd54a'};
tabs.append(tab);
let G=null,pick=null;
function sync(){Object.values(conns).forEach(c=>c.send({daba:G}));show(G)}
function start(){if(!host)return alert('যে রুম খুলেছে সে শুরু করবে');if(st.list.length<2)return alert('দাবা খেলতে ২ জন লাগবে');if(!window.Chess)return alert('একটু পরে আবার চাপুন');
G={pl:st.list.slice(0,2).map(p=>({id:p.id,name:p.name})),fen:new Chess().fen(),last:null};sync()}
function act(a,id){if(!G)return;const c=new Chess(G.fen);if(c.game_over()||G.pl[c.turn()==='w'?0:1].id!==id)return;
if(!c.move({from:a.from,to:a.to,promotion:'q'}))return;G.fen=c.fen();G.last=[a.from,a.to];sync()}
const emit=a=>host?act(a,peer.id):hostConn.send({daba:a});
function show(g){if(!window.Chess){setTimeout(()=>show(g),300);return}
if(!G||G.fen!==g.fen){pick=null;window.tok&&tok(600,.08,3)}G=g;draw()}
function draw(){const c=new Chess(G.fen),me=G.pl.findIndex(p=>p.id===peer.id),turn=c.turn()==='w'?0:1,targets=pick?c.moves({square:pick,verbose:true}).map(m=>m.to):[],cells=[];
for(let i=0;i<64;i++){const k=me===1?63-i:i,sq='abcdefgh'[k%8]+(8-(k>>3)),p=c.get(sq),d=document.createElement('div');
d.style.cssText='aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:min(9vw,40px);line-height:1;background:'+((k%8+(k>>3))%2?'#b58863':'#f0d9b5');
if(G.last&&G.last.includes(sq))d.style.background='#cdd26a';if(sq===pick)d.style.background='#6fbf73';
if(p){d.textContent={p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'}[p.type]+'\uFE0E';d.style.color=p.color==='w'?'#fff':'#111';d.style.textShadow=p.color==='w'?'0 0 2px #000,0 2px 3px #000':'0 1px 2px #fff'}
if(targets.includes(sq))d.style.boxShadow='inset 0 0 0 4px #2a7';
d.onclick=()=>{if(me!==turn)return;if(targets.includes(sq))return emit({from:pick,to:sq});pick=p&&p.color===c.turn()?sq:null;draw()};cells.push(d)}
$('dBoard').replaceChildren(...cells);
$('dMsg').textContent=c.in_checkmate()?'🏆 চেকমেট! '+G.pl[1-turn].name+' জিতেছে':c.game_over()?'ড্র!':'চাল: '+G.pl[turn].name+(turn?' (কালো)':' (সাদা)')+(c.in_check()?' | চেক!':'')}
$('dStart').onclick=start;window.dabaAct=act;window.dabaShow=show;
})();
