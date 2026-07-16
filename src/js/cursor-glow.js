// Cursor Glow
(function(){
  const g=document.getElementById('cursor-glow');
  let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty;
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
  (function lerp(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    g.style.left=cx+'px';g.style.top=cy+'px';requestAnimationFrame(lerp);})();
})();
