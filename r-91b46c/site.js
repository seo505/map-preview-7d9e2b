const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}});
function setTopic(value){for(const f of all('[data-i]'))f.setAttribute('aria-pressed',String(f.dataset.i===value));for(const a of all('.study'))a.hidden=value!=='all'&&value!==a.dataset.filter}
for(const f of all('[data-i]'))f.onclick=()=>{history.replaceState(null,'',location.pathname);setTopic(f.dataset.i)};
for(const d of all('dialog')){d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};d.onclose=()=>{if(location.hash==='#'+d.id)history.replaceState(null,'',location.pathname)}};
function go(){let target=document.getElementById(location.hash.slice(1));for(const d of all('.panel[open]'))if(d!==target)d.close();if(!target)return;if(target.matches('.panel')){if(!target.open)target.showModal();target.scrollTop=0}
if(target.matches('.study')){if(target.hidden)setTopic('all');requestAnimationFrame(()=>target.scrollIntoView())}}
window.addEventListener('hashchange',go);go();
for(const z of all('.zoom'))z.onclick=()=>{const pic=z.querySelector('img');$('#graphic img').src=pic.src;$('#graphic img').alt=pic.alt;$('#graphic p').textContent=pic.alt;$('#graphic').showModal()};
let toastTime;
for(const c of all('.copy'))c.onclick=async()=>{let url=location.origin+location.pathname+'#'+c.dataset.for;try{await navigator.clipboard.writeText(url);$('.toast').textContent="Link copied";clearTimeout(toastTime);toastTime=setTimeout(()=>$('.toast').textContent='',2200)}catch{window.prompt("Copy this link",url)}};
if($('#find')){
 const tiles=all('.resource'),cards=all('.mini'),words=['research library clinical evidence study studies publication pdf werny shirani el kholy sleeve survival accuracy results meta analysis','guided kit directory hiossen oneguide implant direct keys sleeve drills burs drilling manual protocol','glossary terms terminology stent keyless sleeveless platform drill sleeve','files scan scanner digital imaging files checklist cbct stl dicom prescription setup documentation submission form','regulatory instructions fda ifu device','lab policies terms privacy shipping warranty changes remake complaint'];
 const filter=()=>{let q=$('#find').value.trim().toLowerCase();let total=0;
 function matches(a,k){let t=(a.textContent+' '+k).toLowerCase().replace(/[^a-z0-9 ]/g,' ');return q.split(/[\s-]+/).every(w=>t.includes(w))}
 tiles.forEach((x,i)=>{x.hidden=!matches(x,words[i]);total+=!x.hidden});
 cards.forEach((x,i)=>{x.hidden=!matches(x,['implant placement pilot guided freehand deviation platform','sleeve model drill burs key','clinical marginal bone loss trials'][i]+' research study')});
 const n=cards.filter(x=>!x.hidden).length;
 $('#featured').hidden=!n;$('#resources').hidden=!total;$('#matches').textContent=q?(total+n?(total+' resource'+(total===1?'':'s')+' and '+n+' research brief'+(n===1?'':'s')):'No matches. Try “sleeve”, “scan” or “survival”.'):'';
 };
 $('#find').addEventListener('input',filter);window.addEventListener('pageshow',filter);
}
