const scene=document.querySelector('#scene'), spots=document.querySelector('#spots'), hints=document.querySelector('#hints'), lighting=document.querySelector('#lighting'), lamp=document.querySelector('[data-light]'), menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav');
let dim=false,show=false;
function toggleLighting(){dim=!dim; scene.classList.toggle('dim',dim); lighting.textContent=dim?'Brighten lights':'Dim lights'; lighting.setAttribute('aria-pressed',dim);lamp.setAttribute('aria-pressed',dim)}
lighting.addEventListener('click',toggleLighting);lamp.addEventListener('click',toggleLighting);
hints.addEventListener('click',()=>{show=!show;spots.classList.toggle('show',show);hints.textContent=show?'Hide hotspots':'Show hotspots';hints.setAttribute('aria-pressed',show)});
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'});
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = 'Menu';

    // Revisit the same anchor after manual scrolling or a viewport resize.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || link.hash !== location.hash) return;
    const destination = document.getElementById(link.hash.slice(1));
    if (!destination) return;
    event.preventDefault();
    destination.scrollIntoView({block: 'start'});
  });
});
const header = document.querySelector('.header');
const navigationLinks = [...nav.querySelectorAll('a')];
const pageSections = [...document.querySelectorAll('main section[id]')];
const home = pageSections[0];
const progressBar = document.querySelector('.scroll-progress');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const fullDepth = window.matchMedia('(min-width: 901px) and (pointer: fine)');
let activeSection = home;
let lastDepth = -1;

function setActiveSection(section) {
  if (section === activeSection) return;
  activeSection = section;
  for (const link of navigationLinks) {
    const active = link.hash === '#' + section.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function updateScrollFrame() {
  const scroll = Math.max(0, window.scrollY);
  const viewport = window.innerHeight;
  const maxScroll = Math.max(0, document.scrollingElement.scrollHeight - viewport);
  const marker = header.offsetHeight + 36;
  let current = home;

  if (studioIntro.hidden && scroll > 1) {
    if (maxScroll > 0 && scroll >= maxScroll - 2) {
      current = pageSections.at(-1);
    } else {
      for (const section of pageSections) {
        if (section.getBoundingClientRect().top > marker) break;
        current = section;
      }
    }
  }

  const depth = fullDepth.matches && !reducedMotion.matches && studioIntro.hidden
    ? Math.min(1, scroll / Math.max(1, scene.offsetHeight))
    : 0;

  setActiveSection(current);
  progressBar.style.transform = 'scaleX(' + (maxScroll ? Math.min(1, scroll / maxScroll) : 0) + ')';
  if (depth !== lastDepth) {
    scene.style.setProperty('--scene-depth', depth.toFixed(4));
    lastDepth = depth;
  }
}

let scrollFrame = 0;
function scheduleScrollFrame() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollFrame();
  });
}

const dialog=document.querySelector('#certificate-dialog'), certTitle=document.querySelector('#cert-title'), certImg=document.querySelector('#cert-img'), certFull=document.querySelector('#cert-full');
document.querySelectorAll('[data-cert]').forEach(btn=>btn.addEventListener('click',()=>{certTitle.textContent=btn.dataset.title;certImg.src=btn.dataset.cert;certImg.alt=btn.dataset.title+' certificate';certFull.href=btn.dataset.title==='Hacktoberfest 2026'?'assets/certificates/hacktoberfest-2026.pdf':btn.dataset.cert;dialog.showModal()}));
document.querySelector('#close-cert').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

// Opening sequence is played at the home page, without interrupting deep links.
const studioIntro=document.querySelector('#studio-intro');
const skipIntro=document.querySelector('#skip-intro');
const replayIntro=document.querySelector('#replay-intro');
const introDuration = 5200;
const quietIntroDuration = 1800;
let studioTimer;
let previousFocus;
let restoreScrollAfterIntro;
const deferredReveals = new Set();
const homeLink = document.querySelector('.brand');

function scrollToHome() {
  window.scrollTo({top: 0, behavior: 'instant'});
  setActiveSection(home);
}
const introPage=[document.querySelector('header'),document.querySelector('main'),document.querySelector('footer')];
function closeStudioIntro(){
  if (studioIntro.hidden) return;
  clearTimeout(studioTimer);
  stopIntroAudio();
  stopHomepageAudio();
  document.body.classList.remove('intro-active');
  scrollToHome();
  studioIntro.hidden = true;
  studioIntro.classList.remove('playing');
  scheduleScrollFrame();
  introPage.forEach(element => element.inert = false);
  for (const element of deferredReveals) revealObserver.observe(element);
  deferredReveals.clear();

  const previousBounds = previousFocus?.getBoundingClientRect();
  const previousIsVisible = previousBounds && previousBounds.width > 0 &&
    previousBounds.top >= header.offsetHeight && previousBounds.bottom <= window.innerHeight;
  (previousIsVisible && previousFocus !== document.body ? previousFocus : homeLink)
    .focus({preventScroll: true});

  if (restoreScrollAfterIntro) {
    if (document.readyState === 'complete') restoreScrollAfterIntro();
    else window.addEventListener('load', restoreScrollAfterIntro, {once: true});
    restoreScrollAfterIntro = null;
  }
}
function playStudioIntro(){
  if(!studioIntro.hidden)return;
  previousFocus=document.activeElement;
  scrollToHome();
  document.body.classList.add('intro-active');
  studioIntro.hidden = false;
  introPage.forEach(element => element.inert = true);
  skipIntro.focus({preventScroll: true});
  document.body.style.setProperty('--intro-duration', introDuration + 'ms');
  studioIntro.classList.add('playing');
  scheduleScrollFrame();
  stopHomepageAudio();
  introStartedAt=performance.now();
  startIntroAudio();
  // The timer releases the page even if a stylesheet or animation is interrupted.
  studioTimer = setTimeout(closeStudioIntro, reducedMotion.matches ? quietIntroDuration : introDuration + 120);
}
skipIntro.addEventListener('click', closeStudioIntro);
studioIntro.addEventListener('animationend', event => {
  if (event.target === studioIntro && event.animationName === 'studio-finish') closeStudioIntro();
});
studioIntro.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeStudioIntro()}else if(event.key==='Tab'){event.preventDefault();skipIntro.focus({preventScroll: true})}});
replayIntro.addEventListener('click', () => {
  if (location.hash && location.hash !== '#home') {
    const url = new URL(location.href);
    url.hash = 'home';
    history.replaceState(history.state, '', url);
  }
  playStudioIntro();
});


// Wind is an unobtrusive, outdoor-only effect; pause it while offscreen.
const windMotion=document.querySelector('#window-motion');
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry]) => {
    const offscreen = !entry.isIntersecting;
    windMotion.classList.toggle('offscreen', offscreen);
    scene.classList.toggle('offscreen', offscreen);
  }, {threshold:.05}).observe(scene);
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
  const runtime = (reducedMotion.matches ? quietIntroDuration : introDuration) / 1000;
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
window.addEventListener('scroll', scheduleScrollFrame, {passive: true});
window.addEventListener('resize', scheduleScrollFrame);
window.addEventListener('pageshow', scheduleScrollFrame);
window.addEventListener('hashchange', () => {
  if (!studioIntro.hidden && location.hash && location.hash !== '#home') {
    const target = pageSections.find(section => location.hash === '#' + section.id);
    if (target) {
      closeStudioIntro();
      target.scrollIntoView();
    }
  }
  scheduleScrollFrame();
});
reducedMotion.addEventListener?.('change', () => {
  if (reducedMotion.matches) closeStudioIntro();
  scheduleScrollFrame();
});
if ('ResizeObserver' in window) {
  const layoutObserver = new ResizeObserver(scheduleScrollFrame);
  layoutObserver.observe(document.querySelector('main'));
}

if ((!location.hash || location.hash === '#home') && !reducedMotion.matches) {
  if ('scrollRestoration' in history) {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    restoreScrollAfterIntro = () => { history.scrollRestoration = previousRestoration; };
  }
  playStudioIntro();
}
scheduleScrollFrame();

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        if (!reducedMotion.matches) {
          if (element.dataset.reveal === 'lines') {
            const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
            const lines = Math.round(element.clientHeight / lineHeight);
            element.style.setProperty('--reveal-lines', Math.max(1, lines || 1));
          }
          element.classList.add('scroll-revealed');
        }
        revealObserver.unobserve(element);
      }
    }, {threshold: 0.06})
  : null;

function observeScrollReveals(elements, kind) {
  if (!revealObserver) return;
  elements.forEach((element, index) => {
    element.dataset.reveal = kind;
    element.style.setProperty('--reveal-delay', Math.min(index, 3) * 95 + 'ms');
    if (studioIntro.hidden) revealObserver.observe(element);
    else deferredReveals.add(element);
  });
}

const revealGroups = [
  ['.content > .section', 'divider'],
  ['.section-head h2', 'heading'],
  ['#about .portrait', 'portrait'],
  ['#about .about-copy > .eyebrow, #about .about-copy > h2', 'heading'],
  ['#about .about-copy > p:not(.eyebrow)', 'lines'],
  ['#about .about-copy > .actions', 'rise'],
  ['.shelfsync-preview', 'image'],
  ['.shelfsync-overview, .shelfsync-details', 'rise'],
  ['.skill-list article', 'skill'],
  ['.events .event', 'certificate'],
  ['.interests-grid .interest-card', 'interest'],
  ['.socials a, .resume-row', 'contact'],
];

for (const [selector, kind] of revealGroups) {
  observeScrollReveals([...document.querySelectorAll(selector)], kind);
}
