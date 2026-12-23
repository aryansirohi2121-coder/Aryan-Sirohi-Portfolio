const scene=document.querySelector('#scene'), spots=document.querySelector('#spots'), hints=document.querySelector('#hints'), lighting=document.querySelector('#lighting'), lamp=document.querySelector('[data-light]'), menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav');
let dim=false,show=false;
function toggleLighting(){dim=!dim; scene.classList.toggle('dim',dim); lighting.textContent=dim?'Brighten lights':'Dim lights'; lighting.setAttribute('aria-pressed',dim);lamp.setAttribute('aria-pressed',dim)}
lighting.addEventListener('click',toggleLighting);lamp.addEventListener('click',toggleLighting);
hints.addEventListener('click',()=>{show=!show;spots.classList.toggle('show',show);hints.textContent=show?'Hide hotspots':'Show hotspots';hints.setAttribute('aria-pressed',show)});
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}));
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}})},{rootMargin:'-18% 0px -62% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));
const dialog=document.querySelector('#certificate-dialog'), certTitle=document.querySelector('#cert-title'), certImg=document.querySelector('#cert-img'), certFull=document.querySelector('#cert-full');
document.querySelectorAll('[data-cert]').forEach(btn=>btn.addEventListener('click',()=>{certTitle.textContent=btn.dataset.title;certImg.src=btn.dataset.cert;certImg.alt=btn.dataset.title+' certificate';certFull.href=btn.dataset.title==='Hacktoberfest 2026'?'assets/certificates/hacktoberfest-2026.pdf':btn.dataset.cert;dialog.showModal()}));
document.querySelector('#close-cert').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

// Opening sequence is played at the home page, without interrupting deep links.
const studioIntro=document.querySelector('#studio-intro');
const skipIntro=document.querySelector('#skip-intro');
const replayIntro=document.querySelector('#replay-intro');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let studioTimer;
let previousFocus;
const introPage=[document.querySelector('header'),document.querySelector('main'),document.querySelector('footer')];
function closeStudioIntro(){
  clearTimeout(studioTimer);
  stopIntroAudio();
  stopHomepageAudio();
  studioIntro.hidden=true;
  introPage.forEach(element=>element.inert=false);
  studioIntro.classList.remove('playing');
  document.body.style.overflow='';
  document.body.classList.remove('intro-active');
  if(previousFocus && previousFocus!==document.body) previousFocus.focus({preventScroll:true});
}
function playStudioIntro(){
  if(!studioIntro.hidden)return;
  previousFocus=document.activeElement;
  window.scrollTo({top:0,behavior:'instant'});
  studioIntro.classList.remove('playing');
  studioIntro.hidden=false;
  introPage.forEach(element=>element.inert=true);
  skipIntro.focus({preventScroll:true});
  document.body.style.overflow='hidden';
  document.body.classList.add('intro-active');
  studioIntro.classList.add('playing');
  stopHomepageAudio();
  introStartedAt=performance.now();
  startIntroAudio();
  studioTimer=setTimeout(closeStudioIntro,reducedMotion.matches?1800:5200);
}
skipIntro.addEventListener('click',closeStudioIntro);
studioIntro.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeStudioIntro()}else if(event.key==='Tab'){event.preventDefault();skipIntro.focus()}});
replayIntro.addEventListener('click',playStudioIntro);


// Wind is an unobtrusive, outdoor-only effect; pause it while offscreen.
const windMotion=document.querySelector('#window-motion');
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>windMotion.classList.toggle('offscreen',!entry.isIntersecting),{threshold:.05}).observe(scene);
}


// Two independent, local original soundtracks. Intro tries autoplay, while
// homepage sound always begins paused and needs an explicit visitor action.
const ambience=document.querySelector('#night-ambience');
const introAudio=document.querySelector('#intro-ambience');
const soundButton=document.querySelector('#sound-toggle');
let introStartedAt=0;
let introRequest=0;
let homeRequest=0;
function renderHomepageSound(){
  const playing=!ambience.paused;
  soundButton.setAttribute('aria-pressed',String(playing));
  soundButton.textContent=playing?'Mute sound':'Enable sound';
}
function stopHomepageAudio(){
  homeRequest++;
  ambience.pause();
  ambience.currentTime=0;
  renderHomepageSound();
}
function stopIntroAudio(){
  introRequest++;
  introAudio.pause();
  introAudio.currentTime=0;
}
async function startIntroAudio(){
  if(studioIntro.hidden)return;
  const request=++introRequest;
  const elapsed=(performance.now()-introStartedAt)/1000;
  const runtime=reducedMotion.matches?1.8:5.2;
  if(elapsed>=runtime-.15)return;
  // On a late tap, seek to the right part of the score for its natural fade.
  try{introAudio.currentTime=Math.max(0,elapsed)}catch{}
  try{
    await introAudio.play();
    if(request!==introRequest||studioIntro.hidden){if(studioIntro.hidden)introAudio.pause();return}
  }catch(error){
    // A browser may block autoplay until a real visitor gesture. No prompt is shown.
  }
}
introAudio.volume=.82;
ambience.volume=.72;
// If autoplay was blocked, an ordinary interaction within the intro can
// unlock playback; no dedicated sound button or prompt is displayed.
studioIntro.addEventListener('pointerdown',event=>{
  if(!event.target.closest('button')&&introAudio.paused)startIntroAudio();
});
soundButton.addEventListener('click',async()=>{
  if(!ambience.paused){stopHomepageAudio();return}
  const request=++homeRequest;
  try{
    await ambience.play();
    if(request!==homeRequest||!studioIntro.hidden){if(!studioIntro.hidden)ambience.pause();return}
    renderHomepageSound();
  }catch(error){
    if(request===homeRequest){renderHomepageSound();soundButton.textContent='Retry sound'}
  }
});
ambience.addEventListener('play',renderHomepageSound);
ambience.addEventListener('pause',renderHomepageSound);
ambience.addEventListener('error',renderHomepageSound);
if((!location.hash||location.hash==='#home')&&!reducedMotion.matches)playStudioIntro();
