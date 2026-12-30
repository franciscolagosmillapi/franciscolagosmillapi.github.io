const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav'),drop=document.querySelector('.nav-dropdown'),dd=document.querySelector('.dropdown-toggle');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open);toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});
dd?.addEventListener('click',()=>{const open=drop.classList.toggle('open');dd.setAttribute('aria-expanded',open)});
document.addEventListener('click',e=>{if(!drop?.contains(e.target)){drop?.classList.remove('open');dd?.setAttribute('aria-expanded','false')}});
const photos=[...document.querySelectorAll('.photo')],dialog=document.querySelector('.lightbox');if(dialog&&photos.length){let i=0;const image=dialog.querySelector('img'),counter=dialog.querySelector('.counter');const show=n=>{i=(n+photos.length)%photos.length;const src=photos[i].querySelector('img');image.src=src.src;image.alt=src.alt;counter.textContent=(i+1)+' / '+photos.length};photos.forEach((el,n)=>el.addEventListener('click',()=>{show(n);dialog.showModal()}));dialog.querySelector('.close-view').addEventListener('click',()=>dialog.close());dialog.querySelector('.prev').addEventListener('click',()=>show(i-1));dialog.querySelector('.next').addEventListener('click',()=>show(i+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});}


// Pie de página: firma en negrita y estrella de ocho puntas.
(()=>{
  const updateFooter=()=>{
    const footer=document.querySelector('footer');
    if(!footer || !/^Francisco Lagos\s*[-–]\s*Fotógrafo$/u.test(footer.textContent.trim())) return;
    const star=document.createElement('span');
    star.setAttribute('aria-hidden','true');
    star.style.cssText='display:inline-block;width:.9em;height:.9em;background:#000;vertical-align:-.07em;margin:0 .15em;clip-path:polygon(50% 0%,58% 31%,85% 15%,69% 42%,100% 50%,69% 58%,85% 85%,58% 69%,50% 100%,42% 69%,15% 85%,31% 58%,0% 50%,31% 42%,15% 15%,42% 31%)';
    footer.style.fontWeight='700';
    footer.replaceChildren('Francisco Lagos ',star,' Fotógrafo');
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',updateFooter,{once:true}); else updateFooter();
})();


// Disuasion de descargas casuales en la galeria y el visor.
(()=>{
  const selector='.gallery .photo, .lightbox img';
  const isPhoto=e=>e.target instanceof Element && e.target.closest(selector);
  const block=e=>{if(isPhoto(e))e.preventDefault()};
  document.addEventListener('contextmenu',block,true);
  document.addEventListener('dragstart',block,true);
  document.addEventListener('auxclick',e=>{if(e.button===1)block(e)},true);
  const prepare=()=>document.querySelectorAll('.gallery .photo img, .lightbox img').forEach(img=>{
    img.draggable=false;
    img.style.setProperty('-webkit-touch-callout','none');
    img.style.setProperty('-webkit-user-drag','none');
    img.style.userSelect='none';
    img.style.webkitUserSelect='none';
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});else prepare();
  document.addEventListener('keydown',e=>{
    if(document.querySelector('.lightbox[open]')&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s')e.preventDefault();
  },true);
})();


// El menu Contacto dirige al formulario de la web.
(()=>{
  const update=()=>document.querySelectorAll('.site-header nav a[href^="mailto:"]').forEach(link=>{if(link.textContent.trim().toLowerCase()==='contacto')link.setAttribute('href','contacto.html')});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update,{once:true});else update();
})();


// Mejoras de navegación, visibilidad y carga del portafolio.
(()=>{
  if(!document.querySelector('link[rel="icon"]')){
    const icon=document.createElement('link');icon.rel='icon';icon.type='image/svg+xml';
    icon.href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cpolygon%20fill%3D%22black%22%20points%3D%2250%2C3%2058%2C31%2083%2C17%2069%2C42%2097%2C50%2069%2C58%2083%2C83%2058%2C69%2050%2C97%2042%2C69%2017%2C83%2031%2C58%203%2C50%2031%2C42%2017%2C17%2042%2C31%22%2F%3E%3C%2Fsvg%3E";document.head.append(icon);
  }
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const media=[...document.querySelectorAll('.cover, .gallery .photo, .reel')];
  const galleryImages=[...document.querySelectorAll('.gallery .photo img')];
  const initialCount=window.matchMedia('(max-width:700px)').matches?1:2;
  galleryImages.forEach((img,n)=>{
    img.decoding='async';img.loading=n<initialCount?'eager':'lazy';
  });
  if('IntersectionObserver' in window && !reduced.matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}
    }),{threshold:0.08});
    media.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal-pending');observer.observe(el);}});
    reduced.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();media.forEach(el=>el.classList.add('reveal-in'));}});
  }
  const viewer=document.querySelector('.lightbox'),viewImage=viewer?.querySelector('img');
  if(viewImage){
    let start=null;
    viewImage.addEventListener('touchstart',e=>{start=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
    viewImage.addEventListener('touchmove',e=>{if(e.touches.length>1)start=null;},{passive:true});
    viewImage.addEventListener('touchcancel',()=>{start=null;},{passive:true});
    viewImage.addEventListener('touchend',e=>{
      if(!start||!e.changedTouches.length){start=null;return;}
      const p=e.changedTouches[0],dx=p.clientX-start.x,dy=p.clientY-start.y;start=null;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4&&viewer.open){viewer.querySelector(dx<0?'.next':'.prev')?.click();}
    },{passive:true});
  }
  if(media.length){
    const top=document.createElement('button');top.type='button';top.className='back-to-top';top.setAttribute('aria-label','Volver arriba');top.title='Volver arriba';top.textContent='↑';top.hidden=true;document.body.append(top);
    const update=()=>{top.hidden=window.scrollY<320;};
    window.addEventListener('scroll',update,{passive:true});update();
    top.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'}));
  }
})();
