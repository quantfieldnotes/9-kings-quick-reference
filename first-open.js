function firstOpen(key) {
  try {
    const id = '9k-motion2:' + key;
    if (sessionStorage.getItem(id)) return false;
    sessionStorage.setItem(id, '1');
    return true;
  } catch { return false; }
}
const pageName = location.pathname.split('/').pop() || 'index.html';
if (firstOpen(pageName)) document.documentElement.classList.add('page-intro');

const panelFrames=[
  {opacity:0,transform:'translateY(12px)'},
  {opacity:1,transform:'translateY(0)'}
];
const menuTabFrames=[
  {opacity:0,transform:'translateY(6px) scale(.86)'},
  {opacity:1,transform:'translateY(-1px) scale(1.045)',offset:.7},
  {opacity:1,transform:'none'}
];
document.addEventListener('DOMContentLoaded',()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches || !document.documentElement.classList.contains('page-intro') || !('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      observer.unobserve(entry.target);
      if(!motion.matches)entry.target.animate(panelFrames,{duration:260,easing:'ease-out'});
    }
  });
  for(const item of document.querySelectorAll('main article, main figure, main tbody tr')){
    if(item.getClientRects().length && item.getBoundingClientRect().top>=document.documentElement.clientHeight)observer.observe(item);
  }
  motion.addEventListener('change',()=>{if(motion.matches)observer.disconnect()});
});
