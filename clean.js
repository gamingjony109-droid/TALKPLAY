const zcss=document.createElement('style');
zcss.textContent='main.playing>:not(#game),.playing #chatbox,.playing #room,.playing #lNew,.playing #cNew,.playing #lbox h3{display:none!important}.playing #lMsg,.playing #cMsg{font-size:13px;margin:4px 0}.playing.carrom #vids{grid-template-columns:repeat(4,1fr)}';
document.head.append(zcss);
$('chatForm').parentNode.id='chatbox';
['lMsg','cMsg'].forEach(id=>{const m=$(id);if(m)new MutationObserver(()=>{const on=!m.textContent.includes('🏆');$('game').classList.toggle('playing',on);$('game').parentNode.classList.toggle('playing',on)}).observe(m,{childList:true})});
