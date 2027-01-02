const tiles=tabs;tiles.className='tiles';
[...tiles.children].forEach(b=>{const t=b.textContent,i=t.indexOf(' ');b.dataset.i=t.slice(0,i);b.textContent=t.slice(i+1)});
const dcss=document.createElement('style');
dcss.textContent=`h1{font-size:2.6rem!important;margin:6px 0 14px!important}
#setup:not([hidden]){display:grid!important;grid-template-columns:2fr 1.3fr;gap:10px;align-content:start}#setup>*{grid-column:1/-1;margin:0!important;min-width:0}#setup>[hidden]{display:none!important}
.tiles{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important}
.tiles button{margin:0!important;width:auto!important;min-height:92px;padding:8px 4px!important;border-radius:20px!important;font-size:13px!important;line-height:1.25;background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.18)!important}
.tiles button::before{content:attr(data-i);display:block;font-size:32px;margin-bottom:4px}
#name,#code{border-radius:16px!important;padding:12px!important}
#make{font-size:1.25rem!important;padding:15px!important;border-radius:18px!important}
#setup>#code{grid-column:1}#setup>#join{grid-column:2;padding:8px!important;border-radius:16px!important;font-size:1rem!important}`;
document.head.append(dcss);
