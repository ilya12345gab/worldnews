let isDown = false, startX = 0, scrollLeft = 0;
const strip = document.getElementById('catStrip');

strip?.addEventListener('mousedown', (e) => { 
  isDown = true; 
  startX = e.pageX - strip.offsetLeft; 
  scrollLeft = strip.scrollLeft; 
});

window.addEventListener('mouseup', () => isDown = false);
strip?.addEventListener('mouseleave', () => isDown = false);
strip?.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - strip.offsetLeft;
  const walk = (x - startX) * 1.2;
  strip.scrollLeft = scrollLeft - walk;
});

// Likes counter (demo)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.js-like');
  if (!btn) return;
  const card = btn.closest('.news-card');
  const likesEl = card.querySelector('[data-likes]');
  if (!likesEl) return;
  const num = parseInt(likesEl.textContent.replace(/\D/g, ''), 10) || 0;
  const liked = btn.getAttribute('aria-pressed') === 'true';
  const next = liked ? Math.max(0, num - 1) : num + 1;
  likesEl.textContent = new Intl.NumberFormat('ru-RU').format(next) + (next % 10 === 1 && next % 100 !== 11 ? ' лайк' : (next % 10 >= 2 && next % 10 <= 4 && (next % 100 < 10 || next % 100 >= 20) ? ' лайка' : ' лайков'));
  btn.setAttribute('aria-pressed', String(!liked));
});

// Parallax: mouse + scroll
(function(){
  const l1 = document.getElementById('l1');
  const l2 = document.getElementById('l2');
  const l3 = document.getElementById('l3');
  let mx=0,my=0, tx=0, ty=0; 
  const lerp=(a,b,t)=>a+(b-a)*t;

  const update = () => {
    tx = lerp(tx, mx, 0.06);
    ty = lerp(ty, my, 0.06);
    const sy = window.scrollY || 0;
    if(l1) l1.style.transform = `translate3d(${tx*22}px, ${ty*10 + sy*0.03}px, 0)`;
    if(l2) l2.style.transform = `translate3d(${tx*-26}px, ${ty*-14 + sy*0.05}px, 0)`;
    if(l3) l3.style.transform = `translate3d(${tx*12}px, ${ty*-18 + sy*0.04}px, 0)`;
    requestAnimationFrame(update);
  };

  window.addEventListener('mousemove', (e)=>{
    const cx=innerWidth/2, cy=innerHeight/2; 
    mx=(e.clientX-cx)/cx; 
    my=(e.clientY-cy)/cy;
  }, { passive: true });

  requestAnimationFrame(update);
})();