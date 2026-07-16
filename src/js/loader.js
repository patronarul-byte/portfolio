// Loader
(function(){
  const fill=document.getElementById('loadFill'),pct=document.getElementById('loadPct'),loader=document.getElementById('loader');
  let p=0;
  const t=setInterval(()=>{
    p=Math.min(100,p+Math.random()*17);
    fill.style.width=p+'%';pct.textContent=Math.floor(p)+'%';
    if(p>=100){clearInterval(t);setTimeout(()=>{loader.classList.add('done');revealHero();},350);}
  },110);
  setTimeout(()=>{if(!loader.classList.contains('done')){loader.classList.add('done');revealHero();}},3200);
})();
function revealHero(){document.querySelectorAll('#hero .rv').forEach(el=>el.classList.add('in'));}
