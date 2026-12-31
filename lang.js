const gt=document.createElement('div');gt.id='gt';gt.style.textAlign='center';document.querySelector('main').prepend(gt);
['lBoard','dBoard'].forEach(id=>{const e=$(id);if(e)e.classList.add('notranslate')});
if(typeof dice!=='undefined')dice.classList.add('notranslate');
const setBtn=document.createElement('button');setBtn.type='button';setBtn.className='notranslate';setBtn.textContent='⚙️ Settings / Language';
gt.before(setBtn);gt.hidden=true;setBtn.onclick=()=>gt.hidden=!gt.hidden;
window.gtInit=()=>new google.translate.TranslateElement({pageLanguage:'bn'},'gt');
const gs=document.createElement('script');gs.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.append(gs);
