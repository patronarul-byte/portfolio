// Contact Form → Mailto
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('cf-name').value,em=document.getElementById('cf-email').value,
        s=document.getElementById('cf-subj').value||'Portfolio inquiry',m=document.getElementById('cf-msg').value;
  location.href=`mailto:arulpatron@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(m+'\n\n— '+n+' ('+em+')')}`;
});
