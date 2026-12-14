(function(){
  var enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  var orbit=document.createElement('div');
  orbit.className='photo-orbit';
  orbit.setAttribute('aria-hidden','true');
  document.body.appendChild(orbit);
  var frame=0;
  var x=0,y=0;
  document.addEventListener('pointermove',function(event){
    var overPhoto=enabled.matches && event.pointerType==='mouse' && event.target.closest('.split-panel,.dish-photo,.gallery-group,.story-portrait-wrap,.hero-backdrop');
    orbit.classList.toggle('visible',Boolean(overPhoto));
    if(!overPhoto)return;
    x=event.clientX;y=event.clientY;
    if(!frame)frame=requestAnimationFrame(function(){
      orbit.style.transform='translate('+(x-18)+'px,'+(y-18)+'px)';frame=0;
    });
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){orbit.classList.remove('visible');});
  enabled.addEventListener('change',function(){orbit.classList.remove('visible');});
})();
