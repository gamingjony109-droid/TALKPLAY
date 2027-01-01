const off=document.createElement('button');off.type='button';off.textContent='📴 Offline খেলা (লুডু, ক্যারম)';off.onclick=()=>location.href='offline.html';$('setup').append(off);
if(navigator.serviceWorker)navigator.serviceWorker.register('sw.js');
