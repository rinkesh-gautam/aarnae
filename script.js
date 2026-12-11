(()=>{const d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const btn=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
if(btn&&nav){btn.addEventListener('click',()=>{btn.setAttribute('aria-expanded',nav.classList.toggle('open'))});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
d.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
d.querySelectorAll('.rv').forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.style.setProperty('--d',(i%4)*90+'ms');io.observe(el)});
if(!rm&&matchMedia('(hover:hover)').matches){d.querySelectorAll('.tilt').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateX('+(-y*8)+'deg) rotateY('+(x*8)+'deg) translateY(-4px)'});
c.addEventListener('pointerleave',()=>{c.style.transform=''})})}
const p=d.querySelector('.progress'),f=d.querySelector('.frame');let t=false;
const upd=()=>{t=false;const s=scrollY;if(p)p.style.transform='scaleX('+Math.min(1,s/Math.max(1,d.documentElement.scrollHeight-innerHeight))+')';if(f&&!rm)f.style.setProperty('--py',Math.min(s*.07,40)+'px')};
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd()})();
