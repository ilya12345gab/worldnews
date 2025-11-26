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