// Particles
(function(){
  const c=document.getElementById('particles'),x=c.getContext('2d');
  let W,H,pts=[],mouse={x:-999,y:-999};
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;
    const n=Math.min(90,Math.floor(W*H/22000));
    pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.4}));
  }
  size();addEventListener('resize',size);
  addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
  (function draw(){
    x.clearRect(0,0,W,H);
    for(const p of pts){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dm=Math.hypot(p.x-mouse.x,p.y-mouse.y);
      const glow=dm<160?(1-dm/160)*.5:0;
      x.beginPath();x.arc(p.x,p.y,p.r,0,7);
      x.fillStyle=`rgba(96,165,250,${.28+glow})`;x.fill();
    }
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);
        x.strokeStyle=`rgba(59,130,246,${(1-d/120)*.09})`;x.lineWidth=.6;x.stroke();}
    }
    requestAnimationFrame(draw);
  })();
})();
