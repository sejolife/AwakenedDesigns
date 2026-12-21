(function(){
  var slideshows=document.querySelectorAll('.hero-slideshow');
  slideshows.forEach(function(slideshow){
    var slides=Array.prototype.slice.call(slideshow.querySelectorAll('.slide'));
    if(slides.length<2||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var current=Math.max(0,slides.indexOf(slideshow.querySelector('.slide.active')));
    window.setInterval(function(){
      slides[current].classList.remove('active');
      current=(current+1)%slides.length;
      slides[current].classList.add('active');
    },5500);
  });
  var btn=document.querySelector('.menu'),list=document.getElementById('links');
  btn.addEventListener('click',function(){
    var o=list.classList.toggle('open');
    btn.classList.toggle('open',o);
    btn.setAttribute('aria-expanded',o);
    btn.setAttribute('aria-label',o?'Close navigation menu':'Open navigation menu');
  });
  list.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click',function(){
      list.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
      btn.setAttribute('aria-label','Open navigation menu');
    });
  });
  document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});
  var els=document.querySelectorAll('.svc,.card,.steps li,.tile,.facts div,section h2,.lead,.note,form label');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',(Math.min(i,5)*0.09)+'s');el.classList.add('reveal');io.observe(el)});
  }
  var hd=document.querySelector('header');
  function sc(){hd.classList.toggle('scrolled',window.scrollY>40)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  document.querySelectorAll('[data-gallery]').forEach(function(button){
    button.addEventListener('click',function(){
      var tile=button.closest('.tile'),gallery=tile&&tile.querySelector('.project-gallery');
      if(!gallery)return;
      gallery.scrollBy({left:(button.dataset.gallery==='next'?1:-1)*gallery.clientWidth,behavior:'smooth'});
    });
  });
  var f=document.getElementById('quote');
  if(f){
    var err=document.getElementById('err'),p=new URLSearchParams(location.search).get('pkg');
    if(p)f.pkg.value=p;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.name.value.trim()||!f.phone.value.trim()){err.textContent='Enter your name and phone number so we can reply.';return}
      err.textContent='';
      var t='Hello Awakened Designs, my name is '+f.name.value.trim()+'.\nProject: '+f.type.value+'\nPackage: '+f.pkg.value+'\nPhone: '+f.phone.value.trim()+'\nDetails: '+(f.msg.value.trim()||'None yet');
      window.open('https://wa.me/263776847369?text='+encodeURIComponent(t),'_blank','noopener');
    });
  }
})();
