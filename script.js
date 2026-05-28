

/* ── SWIPER ─────────────────────── */
new Swiper('.mySwiper', {
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 22,
  loop: true,
  autoplay: { delay: 3200, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  effect: 'coverflow',
  coverflowEffect: { rotate: 22, stretch: 0, depth: 160, modifier: 1, slideShadows: false },
});

/* ── FLOATING SHAPES ────────────── */
(function spawnShapes(){
  const cont = document.getElementById('shapes');
  const types = ['circle','tri','square'];
  const cols  = { circle:'#00e5ff', tri:'#ff006e', square:'#ffd60a' };

  for(let i=0;i<14;i++){
    const t   = types[i%3];
    const el  = document.createElement('div');
    const sz  = 18 + Math.random()*38;
    el.className = 'fs';
    el.style.left      = Math.random()*100 + '%';
    el.style.width     = sz + 'px';
    el.style.height    = sz + 'px';
    el.style.animationDuration  = (7 + Math.random()*9) + 's';
    el.style.animationDelay     = (-Math.random()*16) + 's';
    if(t==='circle'){
      el.style.borderRadius = '50%';
      el.style.border = `2px solid ${cols.circle}`;
    } else if(t==='square'){
      el.style.border = `2px solid ${cols.square}`;
      el.style.transform = 'rotate(20deg)';
    } else {
      el.style.background   = cols.tri;
      el.style.clipPath = 'polygon(50% 0%,0% 100%,100% 100%)';
    }
    cont.appendChild(el);
  }
})();

/* ── SCROLL REVEAL ──────────────── */
const io = new IntersectionObserver(es => {
  es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── MINI GAME ──────────────────── */
const WISHES = {
  circle:   '🔵 Der Kreis ist ein Symbol der Unendlichkeit! Möge deine Energie, dein Lachen und deine Freude niemals enden. Du bist der wahre Mittelpunkt von allem!💜',
  triangle: '🔺 Das Dreieck ist ein Symbol der Stärke! Du gehst immer vorwärts – im Spiel wie im Leben. Nichts wird dich auf deinem Weg nach oben aufhalten.! 🏆',
  square:   '🟨 Das Quadrat ist ein Symbol für Verlässlichkeit! Auf dich ist immer Verlass. Du bist das Fundament, auf dem das gesamte Team ruht! 🏐',
  star:     '⭐ Du bist der Star! Strahlend, einzigartig, unersetzlich. Möge dieses Jahr dich noch strahlender machen – du hast es verdient🌟',
};
function wish(shape){
  const el = document.getElementById('g-result');
  el.textContent = WISHES[shape];
  el.classList.add('show');
  confetti({ particleCount:70, spread:90, origin:{y:.65}, colors:['#7b2fff','#ff006e','#00e5ff','#ffd60a','#a855f7'] });
}

/* ── CONFETTI BUTTON ────────────── */
function bigConfetti(){
  const end = Date.now() + 3200;
  const c   = ['#7b2fff','#ff006e','#00e5ff','#ffd60a','#a855f7','#fff'];
  (function frame(){
    confetti({ particleCount:7, angle:60,  spread:58, origin:{x:0}, colors:c });
    confetti({ particleCount:7, angle:120, spread:58, origin:{x:1}, colors:c });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* ── LOAD BURST ─────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => confetti({
    particleCount:130, spread:110, origin:{y:.38},
    colors:['#7b2fff','#ff006e','#00e5ff','#ffd60a','#a855f7'],
  }), 700);
});
