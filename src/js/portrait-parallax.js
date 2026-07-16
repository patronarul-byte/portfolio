// Portrait Parallax / 3D Tilt
(function(){
  const wrap=document.getElementById('portraitWrap');if(!wrap)return;
  const hero=document.getElementById('hero');
  hero.addEventListener('mousemove',e=>{
    const r=wrap.getBoundingClientRect();
    const dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;
    wrap.style.transform=`perspective(900px) rotateY(${dx*7}deg) rotateX(${-dy*7}deg)`;
  });
  hero.addEventListener('mouseleave',()=>wrap.style.transform='');
  /* scroll parallax */
  addEventListener('scroll',()=>{
    const y=scrollY;
    if(y<innerHeight)wrap.style.translate=`0 ${y*.12}px`;
  },{passive:true});
})();
