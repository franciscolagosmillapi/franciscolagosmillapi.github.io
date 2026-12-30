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
