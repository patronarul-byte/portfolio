// Typed Roles
(function(){
  const roles=['Backend Developer','Software Engineer','Node.js Developer','API Architect','Scalable Systems Builder'];
  const el=document.getElementById('typed');let ri=0,ci=0,del=false;
  (function tick(){
    const cur=roles[ri];
    el.textContent=cur.slice(0,ci);
    if(!del){ci++;if(ci>cur.length){del=true;setTimeout(tick,1700);return;}}
    else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(tick,del?32:64);
  })();
})();
