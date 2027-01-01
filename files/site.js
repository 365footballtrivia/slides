{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,t=document.querySelector('.track'),dots=document.querySelectorAll('.dots i');
const go=d=>t.scrollTo({left:(Math.round(t.scrollLeft/t.clientWidth)+d)*t.clientWidth,behavior:calm?'auto':'smooth'});
t.addEventListener('scroll',()=>{const k=Math.round(t.scrollLeft/t.clientWidth);dots.forEach((x,i)=>x.classList.toggle('on',i===k))},{passive:true});
t.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}});
document.querySelector('.prev').addEventListener('click',()=>go(-1));document.querySelector('.next').addEventListener('click',()=>go(1))}