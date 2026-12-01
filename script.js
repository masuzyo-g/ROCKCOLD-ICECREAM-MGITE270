/* ==========================================================================
   Crumbs & Co. starter  ·  ITE 270 Module 5
   Rule for this whole file: JavaScript decides WHEN. CSS decides HOW IT LOOKS.
   Most of your JavaScript should only add or remove a class, set a data
   attribute, or set a CSS custom property. The exception is STEP 7.
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Small helper for STEP 7: shows a message and announces it to screen readers */
const toast = $('#toast');
let toastTimer;
function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}


/* ---------- STEP 5: reveal on scroll (R4) ----------------------------------
   1. Make an IntersectionObserver. When an entry isIntersecting, remove
      'pending' from entry.target and stop observing it.
   2. Loop over $$('.reveal'). If an element's getBoundingClientRect().top is
      greater than innerHeight (below the fold), add 'pending' and observe it.
   3. Skip all of this if `reduced` is true.                                 */

// your code here


/* ---------- STEP 6, OPTION A: steps that change a sticky picture (R5) ------
   1. const STORY_MARGIN = '-45% 0px -45% 0px';   (a band in the middle of the screen)
   2. Observe every .step with { rootMargin: STORY_MARGIN }.
   3. When one isIntersecting, set $('#stage').dataset.step = entry.target.dataset.step
      and update #stageLabel's text.
   4. So you can SEE the band: window.motionXray && motionXray.zone(STORY_MARGIN);  */

// your code here


/* ---------- STEP 6, OPTION B: scroll progress for a product zoom (R5) ------
   On scroll (inside requestAnimationFrame):
     const r = zoom.getBoundingClientRect();
     const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
     zoom.style.setProperty('--p', p.toFixed(3));
   If `reduced`, set --p to 1 and skip the listener.                         */

// your code here


/* ---------- STEP 7: click interaction with element.animate() (R6) ----------
   For every .add button:
     1. Update the count and announce(`${name} added. ${count} in your order.`)
     2. Animate something with element.animate([...keyframes], { duration, easing }).
        Ideas: fly a copy of the card's .art to #cart; pop the button; wiggle the cart.
     3. Chain a second animation with .finished.then(() => ...),
        for example a bounce on #count.
     4. If `reduced`, skip the travel and just update the count.             */

let count = 0;
const cart = $('#cart');
const countBadge = $('#count');
const cartMotion = new Set();
function motionAllowed() {
  return !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !document.documentElement.classList.contains('paused') && typeof cart.animate === 'function';
}
function runCartMotion(el, frames, options, cleanup = () => {}) {
  const animation = el.animate(frames, options);
  cartMotion.add(animation);
  return animation.finished.then(() => true, () => false).then(done => {
    cartMotion.delete(animation); cleanup(); return done;
  });
}
function burst(button) {
  const r = button.getBoundingClientRect();
  const colors = ['#84DCC6', '#4B4E6D', '#FAF9F6', '#95A3B3'];
  for (let i = 0; i < 12; i++) {
    const particle = document.createElement('span');
    particle.className = 'cart-particle';
    particle.setAttribute('aria-hidden', 'true');
    particle.textContent = i % 2 ? '❄' : '♥';
    particle.style.left = `${r.left + r.width / 2}px`;
    particle.style.top = `${r.top + r.height / 2}px`;
    particle.style.color = colors[i % colors.length];
    document.body.append(particle);
    const angle = i * Math.PI / 6, radius = 55 + (i % 3) * 16;
    const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
    runCartMotion(particle, [
      {transform:'translate(-50%,-50%) scale(.2)', opacity:0},
      {transform:`translate(calc(-50% + ${x*.55}px),calc(-50% + ${y*.55}px)) scale(1.25)`, opacity:1, offset:.32},
      {transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${i%2?35:-35}deg) scale(.6)`, opacity:0}
    ], {duration:650, easing:'ease-out'}, () => particle.remove());
  }
}
function flyToCart(card, button) {
  const img = card.querySelector('.art img');
  const r = img.getBoundingClientRect(), b = button.getBoundingClientRect(), target = cart.getBoundingClientRect();
  const size = 76;
  const x = r.left+r.width/2, y = r.top+r.height/2;
  const visible = y > size/2 && y < innerHeight-size/2;
  const sx = visible ? x : b.left+b.width/2, sy = visible ? y : b.top+b.height/2;
  const dx = target.left+target.width/2-sx, dy = target.top+target.height/2-sy;
  const ghost = document.createElement('img');
  ghost.className = 'cart-ghost'; ghost.alt = ''; ghost.setAttribute('aria-hidden','true');
  ghost.src = img.dataset.cartPng || img.src;
  ghost.style.left = `${sx-size/2}px`; ghost.style.top = `${sy-size/2}px`;
  document.body.append(ghost);
  return runCartMotion(ghost, [
    {transform:'translate(0,0) scale(1)', opacity:1},
    {transform:`translate(${dx*.42}px,${dy*.42-65}px) rotate(-12deg) scale(.85)`, offset:.45, opacity:1},
    {transform:`translate(${dx}px,${dy}px) rotate(12deg) scale(.15)`, opacity:.3}
  ], {duration:850, easing:'cubic-bezier(.45,0,.25,1)'}, () => ghost.remove());
}
$$('.add').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.card');
  count += 1;
  countBadge.hidden = false; countBadge.textContent = count;
  cart.setAttribute('aria-label', `Your order, ${count} items`);
  announce(`${card.dataset.name} added. ${count} in your order.`);
  if (!motionAllowed()) return;
  burst(button);
  runCartMotion(button, [{transform:'scale(1)'},{transform:'scale(.92)'},{transform:'scale(1.1)'},{transform:'scale(1)'}], {duration:300,easing:'ease-out'});
  flyToCart(card, button).then(arrived => {
    if (arrived && motionAllowed()) runCartMotion(cart, [{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}], {duration:330,easing:'ease-out'});
  });
}));
function cancelCartMotion() { cartMotion.forEach(animation => animation.cancel()); }
$('#pauseBtn').addEventListener('click', cancelCartMotion);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', cancelCartMotion);


/* ---------- STEP 9: pause button (R8) ---------------------------------------
   Toggle the class 'paused' on document.documentElement, flip aria-pressed,
   and change the button text between "Pause motion" and "Play motion".     */

// your code here

// STEP 6: select the story step nearest the viewport reading line.
const iceStage = $('#stage');
const iceSteps = $$('#story .step');
let storyQueued = false;
function updateIceStory() {
  storyQueued = false;
  const line = innerHeight * (innerWidth <= 720 ? .75 : .5);
  let index = 0;
  iceSteps.forEach((step, i) => { if (step.getBoundingClientRect().top <= line) index = i; });
  iceStage.dataset.step = iceSteps[index].dataset.step;
  iceStage.dataset.level = String(index);
  $('#stageLabel').textContent = iceSteps[index].querySelector('h3').textContent.replace(/^\d+\. /, '');
}
function queueIceStory() { if (!storyQueued) { storyQueued = true; requestAnimationFrame(updateIceStory); } }
addEventListener('scroll', queueIceStory, {passive:true});
addEventListener('resize', queueIceStory);
updateIceStory();
// STEP 9: pause looping music-note motion.
$('#pauseBtn').addEventListener('click', () => {
  const paused = document.documentElement.classList.toggle('paused');
  $('#pauseBtn').setAttribute('aria-pressed', String(paused));
  $('#pauseBtn').textContent = paused ? 'Play motion' : 'Pause motion';
});

// Storefront entrance: one gust per page load, repeatable hover/focus particles.
const storeDoor = $('#store-door');
let doorHovered = false, doorKeyboard = false, gustPlayed = false;
function updateStoreDoor() {
  const open = doorHovered || doorKeyboard;
  storeDoor.classList.toggle('is-open', open);
  storeDoor.setAttribute('aria-expanded', String(open));
  if (open && !gustPlayed) {
    gustPlayed = true;
    storeDoor.classList.add('gust-once');
  }
}
storeDoor.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { doorHovered = true; updateStoreDoor(); } });
storeDoor.addEventListener('pointerleave', () => { doorHovered = false; updateStoreDoor(); });
storeDoor.addEventListener('focus', () => { if (storeDoor.matches(':focus-visible')) { doorKeyboard = true; updateStoreDoor(); } });
storeDoor.addEventListener('blur', () => { doorKeyboard = false; updateStoreDoor(); });
storeDoor.addEventListener('keydown', e => {
  if (e.key === 'Escape') { doorKeyboard = false; doorHovered = false; updateStoreDoor(); }
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doorKeyboard = !doorKeyboard; updateStoreDoor(); }
});
storeDoor.addEventListener('pointerup', e => { if (e.pointerType === 'touch') { doorKeyboard = !doorKeyboard; updateStoreDoor(); } });

// Menu categories: keep the existing cards and order controls in the DOM.
const menuFilters = $$('.menu-filter');
menuFilters.forEach(button => button.addEventListener('click', () => {
  menuFilters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  $$('#menu-grid .card').forEach(card => { card.hidden = card.dataset.category !== button.dataset.filter; });
}));
