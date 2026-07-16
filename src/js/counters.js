// Counters
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;io.unobserve(e.target);
    const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'';
    const t0=performance.now(),dur=1400;
    (function step(t){
      const k=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-k,3);
      el.textContent=Math.round(end*ease)+suf;
      if(k<1)requestAnimationFrame(step);
    })(t0);
  }),{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));
})();
