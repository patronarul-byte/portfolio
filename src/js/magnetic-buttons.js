// Magnetic Buttons
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    btn.style.transform=`translate(${dx*.18}px,${dy*.28}px)`;
  });
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});
