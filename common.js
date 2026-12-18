const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'৳'+Number(n||0).toLocaleString('en-IN');
function show(id){$$('.screen').forEach(x=>x.classList.toggle('on',x.id===id));
 $$('nav button').forEach(x=>x.classList.toggle('on',x.dataset.s===id));window.scrollTo(0,0);}
function msg(el,text,err){el.innerHTML=text?`<div class="msg${err?' err':''}">${esc(text)}</div>`:'';}
async function api(body){if(!window.API_URL||window.API_URL.includes('PASTE_'))
 throw new Error('Backend এখনো চালু হয়নি (config.js-এ API_URL বসানো বাকি)');
 const r=await fetch(window.API_URL,{method:'POST',body:JSON.stringify(body)});
 const d=await r.json();if(!d.ok)throw new Error(d.message||'সমস্যা হয়েছে');return d;}
async function apiGet(q){const r=await fetch(window.API_URL+'?action='+q);return r.json();}
function getLocation(cb,errCb){if(!navigator.geolocation)return errCb('এই ফোনে location পাওয়া যাচ্ছে না');
 navigator.geolocation.getCurrentPosition(p=>cb(p.coords.latitude,p.coords.longitude),
 ()=>errCb('Location অনুমতি দেওয়া হয়নি'),{enableHighAccuracy:true,timeout:15000});}
const mapsLink=(lat,lng)=>`https://www.google.com/maps?q=${lat},${lng}`;
const mapEmbed=(lat,lng)=>`<iframe class="map" loading="lazy" src="https://www.google.com/maps?q=${lat},${lng}&output=embed"></iframe>`;
