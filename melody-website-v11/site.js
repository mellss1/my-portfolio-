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
