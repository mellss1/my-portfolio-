const btn=document.querySelector('.menu-btn'),header=document.querySelector('.site-header');
if(btn)btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',header.classList.toggle('menu-open')));
document.querySelectorAll('.nav-item > span').forEach(span=>{
  const toggle=e=>{e.stopPropagation();span.parentElement.classList.toggle('open')};
  span.addEventListener('click',toggle);
  span.addEventListener('keydown',e=>{if(e.key==='Enter')toggle(e)});
});
document.addEventListener('click',()=>document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('open')));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  const f=b.dataset.filter;
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const groups=document.querySelectorAll('.print-group');
  (groups.length?groups:document.querySelectorAll('.collection .work-card')).forEach(el=>{
    el.hidden=f!=='all'&&!el.dataset.tags.split(' ').includes(f);
  });
}));

if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting && e.boundingClientRect.bottom>0)return;
    e.target.style.setProperty('--d',(n++*0.12)+'s');e.target.classList.add('in');io.unobserve(e.target)})},{threshold:0.06});
  document.querySelectorAll('.work-card,.page-hero,.section-head,.group-title,.prints-intro,.prints-info,.page-cta,.bio-portrait,.bio-content>*,.exh-row,.service-text,.lesson-illustration,.steps>div,.contact-form,.faq details,.artwork-detail .title-row,.artwork-detail figure,.art-text-block,.series-essay,.series-hero-content')
    .forEach(el=>{el.classList.add('rv');io.observe(el)});
}
