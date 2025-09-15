// main.js
(function () {
  function setupScrollAnimations() {
    const animated = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    if (!animated.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target);} });
    }, { threshold: 0.1 });
    animated.forEach(el => io.observe(el));
  }
  function setupHamburgerMenu() {
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('mainnav');
    if (!btn || !menu) return;
    function closeMenu(){ menu.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
    function toggleMenu(){ const open = menu.classList.toggle('open'); btn.setAttribute('aria-expanded', String(open)); if(open) menu.querySelector('a')?.focus(); }
    btn.addEventListener('click', toggleMenu);
    btn.addEventListener('keydown', (e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toggleMenu(); }});
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeMenu(); });
  }
  function setupLazyMap() {
    const btn = document.getElementById('showMapBtn');
    const wrap = document.getElementById('map-wrapper');
    if (!btn || !wrap) return;
    btn.addEventListener('click', function () {
      wrap.innerHTML = `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.965258607152!2d8.843606976932498!3d48.85901330005553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47971bca4937a3c7%3A0x6b633f8e58a28e5c!2sM%C3%BChlrain%208%2C%2071296%20Heimsheim!5e0!3m2!1sde!2sde!4v1719131669502!5m2!1sde!2sde" width="100%" height="350" style="border:0; border-radius:16px;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    });
  }
  document.addEventListener('DOMContentLoaded', ()=>{ setupScrollAnimations(); setupHamburgerMenu(); setupLazyMap(); });
})();