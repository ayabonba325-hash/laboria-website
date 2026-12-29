const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav?.classList.toggle('open')??false;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Open navigation')}));
document.querySelectorAll('.gallery-group').forEach(group=>{const track=group.querySelector('.gallery-track');const count=group.querySelector('.gallery-count');const figures=[...group.querySelectorAll('figure')];const update=()=>{if(!track||!count||figures.length<2)return;const first=figures[0];const step=first.getBoundingClientRect().width+14;const active=Math.min(figures.length,Math.max(1,Math.round(track.scrollLeft/step)+1));count.textContent=`${active} / ${figures.length}`};track?.addEventListener('scroll',update,{passive:true});group.querySelectorAll('.gallery-arrow').forEach(button=>button.addEventListener('click',()=>{const direction=Number(button.dataset.direction||1);track?.scrollBy({left:direction*((figures[0]?.getBoundingClientRect().width||260)+14),behavior:'smooth'})}))});
const lightbox=document.createElement('div');lightbox.className='gallery-lightbox';lightbox.setAttribute('role','dialog');lightbox.setAttribute('aria-modal','true');lightbox.setAttribute('aria-label','Expanded residence photograph');lightbox.innerHTML='<button type="button" aria-label="Close expanded photograph">×</button><img alt="">';document.body.append(lightbox);const lightboxImage=lightbox.querySelector('img');const close=()=>lightbox.classList.remove('open');lightbox.querySelector('button').addEventListener('click',close);lightbox.addEventListener('click',event=>{if(event.target===lightbox)close()});document.addEventListener('keydown',event=>{if(event.key==='Escape')close()});document.querySelectorAll('.gallery-track img').forEach(img=>img.addEventListener('click',()=>{lightboxImage.src=img.src;lightboxImage.alt=img.alt;lightbox.classList.add('open')}));

// Opening reveal and scroll-in effects
const introLoader=document.querySelector('.intro-loader');
const dismissIntro=()=>introLoader?.classList.add('is-hidden');
window.addEventListener('load',()=>window.setTimeout(dismissIntro,1250),{once:true});
window.setTimeout(dismissIntro,2600);
const revealTargets=document.querySelectorAll('.intro,.living-section .section-heading,.feature,.photo-galleries,.amenities-block,.information,.location-section,.contact-section');
revealTargets.forEach(el=>el.classList.add('reveal-on-scroll'));
if('IntersectionObserver' in window){document.body.classList.add('reveal-ready');const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>revealObserver.observe(el));}


// Scroll-triggered four-image convergence: it does not run on page load.
const collageSection=document.querySelector('.collage-section');
if(collageSection){
  if('IntersectionObserver' in window){
    const collageObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          collageSection.classList.add('is-colliding');
          collageObserver.unobserve(collageSection);
        }
      });
    },{threshold:.22});
    collageObserver.observe(collageSection);
  }else{
    collageSection.classList.add('is-colliding');
  }
}
