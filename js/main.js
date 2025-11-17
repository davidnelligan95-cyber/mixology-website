// Small UI behaviors for the static site
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('navToggle');
  if(!btn) return;
  btn.addEventListener('click',function(){
    var nav=document.querySelector('.nav');
    if(!nav) return;
    if(nav.style.display==='flex'){
      nav.style.display='none';
    } else {
      nav.style.display='flex';
      nav.style.flexDirection='column';
      nav.style.position='absolute';
      nav.style.top='56px';
      nav.style.right='12px';
      nav.style.background='rgba(17,17,18,0.95)';
      nav.style.padding='0.5rem';
      nav.style.borderRadius='6px';
    }
  });
});
