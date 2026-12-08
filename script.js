(() => {
'use strict';
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
if('IntersectionObserver' in window && !reduced){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});$$('.reveal').forEach(el=>observer.observe(el));}else{$$('.reveal').forEach(el=>el.classList.add('visible'));}
const toggle=$('.menu-toggle'), menu=$('.navlinks');
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});$$('.navlinks a').forEach(a=>a.addEventListener('click',closeMenu));
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(max>0?scrollY/max*100:0)+'%';const links=$$('.navlinks a');let active='';for(const a of links){const el=$(a.getAttribute('href'));if(el&&el.getBoundingClientRect().top<=150)active=a.getAttribute('href');}links.forEach(a=>a.classList.toggle('current',a.getAttribute('href')===active));}addEventListener('scroll',updateScroll,{passive:true});addEventListener('resize',updateScroll);updateScroll();
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.filter;$$('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});$$('.project').forEach(p=>{p.hidden=key!=='all'&&!p.dataset.category.split(' ').includes(key);if(!p.hidden)p.classList.add('visible');});}));
const dialog=$('#cert-dialog');let lastTrigger;
$$('.cert-open').forEach(btn=>btn.addEventListener('click',()=>{lastTrigger=btn;$('#dialog-title').textContent=btn.dataset.title;$('#dialog-image').src=btn.dataset.preview;$('#dialog-image').alt=btn.dataset.title;const d=$('#dialog-download');d.href=btn.dataset.file;d.download=btn.dataset.name;dialog.showModal();}));$('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>lastTrigger?.focus());
$('.copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('karkareya29@gmail.com');$('.copy-status').textContent='Adresse copiée !';}catch{const t=document.createElement('textarea');t.value='karkareya29@gmail.com';document.body.append(t);t.select();try{const ok=document.execCommand('copy');$('.copy-status').textContent=ok?'Adresse copiée !':'Adresse : karkareya29@gmail.com';}catch{$('.copy-status').textContent='Adresse : karkareya29@gmail.com';}t.remove();}});
})();
