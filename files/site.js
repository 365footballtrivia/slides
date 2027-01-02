{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const s of document.querySelectorAll('.show')){const t=s.querySelector('.track'),dots=[...s.querySelectorAll('.dots i')],prev=s.querySelector('.prev'),next=s.querySelector('.next');
const at=()=>Math.round(t.scrollLeft/t.clientWidth),go=d=>t.scrollTo({left:(at()+d)*t.clientWidth,behavior:calm?'auto':'smooth'});
t.addEventListener('scroll',()=>{const k=at();dots.forEach((x,i)=>x.classList.toggle('on',i===k));prev.hidden=!k;next.hidden=k===dots.length-1},{passive:true});
t.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}});
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1))}
for(const m of document.querySelectorAll('.more'))m.addEventListener('click',()=>{const open=!m.previousElementSibling.classList.toggle('short');m.textContent=open?'less':'more';m.setAttribute('aria-expanded',open)})}