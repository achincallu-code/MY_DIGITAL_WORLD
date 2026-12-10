(() => {
 const pageLoader=document.querySelector('#pageLoader');
 if(pageLoader){
  const startedAt=performance.now();
  const minimumVisibleTime=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:700;
  let dismissed=false;
  const dismiss=()=>{
   if(dismissed)return;
   dismissed=true;
   window.clearTimeout(fallbackTimer);
   window.setTimeout(()=>{
    pageLoader.classList.add('is-hidden');
    pageLoader.setAttribute('aria-hidden','true');
   },Math.max(0,minimumVisibleTime-(performance.now()-startedAt)));
  };
  const fallbackTimer=window.setTimeout(dismiss,8000);
  if(document.readyState==='complete')dismiss();
  else window.addEventListener('load',dismiss,{once:true});
 }
 const grid=document.querySelector('#projectGrid'), search=document.querySelector('#searchInput'), filters=document.querySelector('#filters'), count=document.querySelector('#visibleCount'), empty=document.querySelector('#emptyState');
 const carouselControls=document.querySelector('#mobileCarouselControls'), previousPage=document.querySelector('#previousProjectPage'), nextPage=document.querySelector('#nextProjectPage'), pageStatus=document.querySelector('#projectPageStatus');
 const compactCatalog=window.matchMedia('(max-width: 900px)'), allCount=filters.querySelector('[data-filter="todos"] span');
 let active='todos', query='';
 const categoryNames={educacion:'Educación',utilidades:'Utilidades',entretenimiento:'Entretenimiento',creatividad:'Creatividad'};
 const mobileOrder=['Semillitas CECyTEM','ACTIVATE + CHIMAL','El pueblo de los sueños','Ecoarmonía','MISI-N-ECO-RETO','EduControl','Cine Flix','Registro Clientes','Comida','Agenda Contactos 2026','Fórmula Uno','Lapbook 2','Día de Muertos','CECY-ASISTE'];
 const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function cardMarkup(p,frameRatio=p.imageRatio||1.72,mobile=false){
  const image=mobile&&p.mobileImage?p.mobileImage:p.image;
  return `<article class="project-card${p.comingSoon?' project-card-coming':''}">
   ${p.comingSoon?`<div class="card-art-button card-art-static" style="aspect-ratio:${safe(frameRatio)}"><img src="${safe(image)}" alt="${safe(p.name)}" loading="lazy" decoding="async"></div>`:`<button class="card-art-button" type="button" style="aspect-ratio:${safe(frameRatio)}" data-preview="${safe(p.name)}" aria-label="Abrir vista previa de ${safe(p.name)}"><img src="${safe(image)}" alt="" loading="lazy" decoding="async"></button>`}
   ${p.comingSoon?`<span class="mobile-coming-label">En desarrollo</span>${p.downloadUrl?`<div class="card-actions"><a class="visit-button" href="${safe(p.downloadUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Descargar ${safe(p.name)} para Android">Descargar app <span aria-hidden="true">↓</span></a></div>`:''}`:`<div class="card-actions"><button class="preview-button" data-preview="${safe(p.name)}">Vista previa <span>↗</span></button><a class="visit-button" href="${safe(p.url)}" target="_blank" rel="noopener">Visitar sitio <span>↗</span></a></div>`}
  </article>`;
 }
 function updateCarouselControls(){
  const pages=grid.querySelectorAll('.project-page'), total=pages.length;
  const current=total?Math.min(total-1,Math.round(grid.scrollLeft/grid.clientWidth)):0;
  if(compactCatalog.matches&&total){
   const height=`${pages[current].offsetHeight}px`;
   if(grid.style.height!==height)grid.style.height=height;
  }else grid.style.removeProperty('height');
  pageStatus.textContent=total?`${current+1} / ${total}`:'';
  previousPage.disabled=current===0;
  nextPage.disabled=current>=total-1;
 }
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12});
 function render(){
  const projects=window.PROJECTS.filter(p=>compactCatalog.matches||!p.mobileOnly);
  if(compactCatalog.matches)projects.sort((a,b)=>mobileOrder.indexOf(a.name)-mobileOrder.indexOf(b.name));
  const list=projects.filter(p=>(active==='todos'||p.category===active)&&`${p.name} ${p.description} ${p.type}`.toLowerCase().includes(query));
  allCount.textContent=String(projects.length);
  count.textContent=String(list.length).padStart(2,'0');empty.hidden=list.length!==0;
  if(compactCatalog.matches){
   const pageSize=9,totalPages=Math.ceil(list.length/pageSize);
   grid.innerHTML=Array.from({length:totalPages},(_,index)=>`<div class="project-page" role="group" aria-roledescription="página" aria-label="Página ${index+1} de ${totalPages}">${list.slice(index*pageSize,(index+1)*pageSize).map(p=>cardMarkup(p,1,true)).join('')}</div>`).join('');
   grid.setAttribute('aria-label','Catálogo de proyectos. Desliza para cambiar de página.');
   grid.setAttribute('tabindex','0');
   carouselControls.hidden=list.length===0;
  }else{
   grid.innerHTML=list.map(p=>cardMarkup(p)).join('');
   grid.removeAttribute('aria-label');
   grid.removeAttribute('tabindex');
   carouselControls.hidden=true;
  }
  grid.scrollLeft=0;
  updateCarouselControls();
  grid.querySelectorAll('.project-card').forEach(el=>observer.observe(el));
 }
 render();
 compactCatalog.addEventListener('change',render);
 grid.addEventListener('scroll',updateCarouselControls,{passive:true});
 window.addEventListener('resize',updateCarouselControls,{passive:true});
 function changeCarouselPage(direction){
  const pages=grid.querySelectorAll('.project-page'),current=Math.round(grid.scrollLeft/grid.clientWidth);
  const target=pages[Math.max(0,Math.min(pages.length-1,current+direction))];
  if(target)grid.scrollTo({left:target.offsetLeft-grid.offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 previousPage.addEventListener('click',()=>changeCarouselPage(-1));
 nextPage.addEventListener('click',()=>changeCarouselPage(1));
 search.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();render()});
 filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;active=b.dataset.filter;filters.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});
 grid.addEventListener('click',e=>{const b=e.target.closest('[data-preview]');if(!b)return;const p=window.PROJECTS.find(x=>x.name===b.dataset.preview);if(!p)return;openPreview(p)});
 const modal=document.querySelector('#previewModal'),frame=document.querySelector('#previewFrame'),loading=document.querySelector('#frameLoading');
 function openPreview(p){document.querySelector('#modalTitle').textContent=p.name;document.querySelector('#openProject').href=p.url;loading.classList.remove('hide');frame.src=p.url;modal.showModal();}
 frame.addEventListener('load',()=>loading.classList.add('hide'));
 let closeTimer;
 function finishClose(){if(!modal.open)return;window.clearTimeout(closeTimer);modal.close()}
 function close(){
  if(!modal.open||modal.classList.contains('is-closing'))return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishClose();return}
  modal.classList.add('is-closing');
  closeTimer=window.setTimeout(finishClose,320);
 }
 modal.addEventListener('animationend',e=>{if(e.target===modal&&e.animationName==='previewModalOut')finishClose()});
 modal.addEventListener('close',()=>{modal.classList.remove('is-closing');frame.src='about:blank'});
 modal.addEventListener('cancel',e=>{e.preventDefault();close()});
 document.querySelector('#modalClose').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});
 const toggle=document.querySelector('#menuToggle'),nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape'&&modal.open)close()});
 const floatingTop=document.querySelector('#floatingTop');
 function updateFloatingTop(){floatingTop.classList.toggle('visible',window.scrollY>420)}
 window.addEventListener('scroll',updateFloatingTop,{passive:true});
 updateFloatingTop();
 document.querySelectorAll('.section-wrap,.coming-card').forEach(el=>observer.observe(el));
})();
