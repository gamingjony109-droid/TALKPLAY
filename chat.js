const box=document.createElement('div');
box.innerHTML='<div id="chatLog" style="max-height:180px;overflow:auto"></div><form id="chatForm"><input id="chatText" placeholder="মেসেজ লিখুন" autocomplete="off" maxlength="200"><button>পাঠান</button></form>';
$('game').append(box);
function showChat(d){const p=document.createElement('p');p.textContent=d.from+': '+d.chat;$('chatLog').append(p);$('chatLog').scrollTop=1e6}
function say(t,id){const p=st.list.find(x=>x.id===id);if(!p)return;const d={chat:String(t).slice(0,200),from:p.name};Object.values(conns).forEach(c=>c.send(d));showChat(d)}
$('chatForm').onsubmit=e=>{e.preventDefault();const t=$('chatText').value.trim();if(!t)return;if(host)say(t,peer.id);else hostConn.send({chat:t});$('chatText').value=''};
