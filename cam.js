const camBtn=document.createElement('button');camBtn.type='button';camBtn.textContent='📷 ক্যামেরা বন্ধ করুন';
camBtn.onclick=()=>{const t=media&&media.getVideoTracks()[0];if(!t)return alert('ভিডিও ছাড়া রুমে ঢুকেছেন');t.enabled=!t.enabled;camBtn.textContent=t.enabled?'📷 ক্যামেরা বন্ধ করুন':'📷 ক্যামেরা চালু করুন'};
$('mic').after(camBtn);
