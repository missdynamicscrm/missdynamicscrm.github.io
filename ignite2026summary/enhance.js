function enhance(){
var q=document.getElementById('q'),bar=document.querySelector('.bar'),start=document.getElementById('start'),pr=document.getElementById('prompts'),partner=document.getElementById('partner'),sl=document.getElementById('slides'),all=document.querySelector('.chip[data-area="all"]'),first=document.querySelector('section.area'),count=document.getElementById('count');
if(!q||!bar||!first)return;
var P=[['Copilot Studio',['copilot studio']],['Dynamics 365',['dynamics 365','d365']],['Power Platform',['power platform','power apps','power automate','power pages']],['Microsoft 365 Copilot',['microsoft 365 copilot','m365 copilot']],['Agent 365',['agent 365']],['Microsoft Foundry',['foundry']],['Fabric',['fabric']],['Azure',['azure']]];
var prod=null,cards=[].slice.call(document.querySelectorAll('.card')),btns=[];
var row=document.createElement('div');row.className='wrap prodrow';row.setAttribute('role','group');row.setAttribute('aria-label','Filter by product');
var lab=document.createElement('span');lab.textContent='Product:';lab.className='prodlab';row.appendChild(lab);
P.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=p[0];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){setProd(prod===p[0]?null:p[0]);});row.appendChild(b);btns.push(b);});
bar.insertBefore(row,count);
var logos=[].slice.call(document.querySelectorAll('.logos li'));
logos.forEach(function(li){var n=li.textContent.trim();li.setAttribute('role','button');li.setAttribute('tabindex','0');li.title='Show '+n+' sessions';li.addEventListener('click',function(){setProd(prod===n?null:n);});li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();li.click();}});});
var empty=document.createElement('p');empty.className='wrap';empty.textContent='No sessions match. Try another word, or tap All / the product again to clear the filters.';empty.style.cssText='display:none;padding:40px 0;font-size:16px;font-weight:600';first.parentNode.insertBefore(empty,first);
var st=document.createElement('style');st.textContent='#count{font-size:14px;font-weight:700;color:#7fe3ff}.prodrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-block:4px 10px}.prodlab{font-size:13px;font-weight:700;color:rgba(255,255,255,.8);margin-inline-end:4px}.logos li{cursor:pointer;transition:transform .15s,box-shadow .15s}.logos li:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.25)}.logos li.on{outline:3px solid #7fe3ff;outline-offset:2px}';document.head.appendChild(st);
function setProd(n){prod=n;btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.textContent===n));});logos.forEach(function(li){li.classList.toggle('on',li.textContent.trim()===n);});q.dispatchEvent(new Event('input'));}
function on(el){return el&&el.getAttribute('aria-pressed')==='true';}
function upd(jump){
if(prod){var t=null;P.forEach(function(p){if(p[0]===prod)t=p[1];});var shown=0;
cards.forEach(function(c){if(!c.hidden&&!t.some(function(x){return c.dataset.q.indexOf(x)>=0;}))c.hidden=true;if(!c.hidden)shown++;});
[].forEach.call(document.querySelectorAll('.sub'),function(s){s.hidden=!s.querySelector('.card:not([hidden])');var m=s.querySelector('details.more');if(m)m.open=true;});
[].forEach.call(document.querySelectorAll('.area'),function(a){a.hidden=!a.querySelector('.card:not([hidden])');});
count.textContent='Showing '+shown+' of '+cards.length+' sessions · '+prod;}
var a=prod||q.value.trim()!==''||(all&&!on(all))||on(partner)||on(sl);
if(start)start.style.display=a?'none':'';if(pr)pr.style.display=a?'none':'';
empty.style.display=document.querySelector('.card:not([hidden])')?'none':'block';
if(jump&&a){var y=bar.getBoundingClientRect().top+window.scrollY;if(window.scrollY<y-2)window.scrollTo({top:y,behavior:'smooth'});}}
q.addEventListener('input',function(){upd(true);});
[].forEach.call(document.querySelectorAll('.chip[data-area]'),function(c){c.addEventListener('click',function(){if(c.dataset.area==='all'&&prod){setProd(null);}else upd(true);});});
if(partner)partner.addEventListener('click',function(){upd(true);});
if(sl)sl.addEventListener('click',function(){upd(true);});
window.addEventListener('hashchange',function(){setTimeout(function(){upd(false);},0);});
upd(false);
}
enhance();
