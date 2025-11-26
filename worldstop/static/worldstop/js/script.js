const menuToggle = document.getElementById('menuToggle');
const topNav = document.getElementById('topNav');
menuToggle?.addEventListener('click', () => {
  const open = topNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : (current === 'dark' ? '' : 'light');
  document.documentElement.setAttribute('data-theme', next);
  themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
});

// Category filter
const strip = document.getElementById('catStrip');
const feed = document.getElementById('newsFeed');
strip?.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat');
  if (!btn) return;
  for (const b of strip.querySelectorAll('.cat')) b.classList.remove('cat--active');
  btn.classList.add('cat--active');
  const cat = btn.dataset.cat;
  for (const card of feed.querySelectorAll('.news-card')) {
    if (cat === 'all') { card.style.display = ''; continue; }
    const tags = card.dataset.cat || '';
    card.style.display = tags.includes(cat) ? '' : 'none';
  }
});

// Drag to scroll categories
let isDown = false, startX = 0, scrollLeft = 0;
strip?.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX - strip.offsetLeft; scrollLeft = strip.scrollLeft; });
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
  let mx=0,my=0, tx=0, ty=0; const lerp=(a,b,t)=>a+(b-a)*t;

  const update = () => {
    tx = lerp(tx, mx, 0.06);
    ty = lerp(ty, my, 0.06);
    const sy = window.scrollY || 0;
    if(l1) l1.style.transform = `translate3d(${tx*22}px, ${ty*10 + sy*0.03}px, 0)`;
    if(l2) l2.style.transform = `translate3d(${tx*-26}px, ${ty*-14 + sy*0.05}px, 0)`;
    if(l3) l3.style.transform = `translate3d(${tx*12}px, ${ty*-18 + sy*0.04}px, 0)`;
    requestAnimationFrame(update);
      };

      // Reduce computation on mobile: update mouse deltas only on pointer move
      window.addEventListener('mousemove', (e)=>{
        const cx=innerWidth/2, cy=innerHeight/2; mx=(e.clientX-cx)/cx; my=(e.clientY-cy)/cy;
      }, { passive: true });

    requestAnimationFrame(update);
    })();