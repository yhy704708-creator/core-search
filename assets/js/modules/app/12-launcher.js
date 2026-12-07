/* --- modules/app/12-launcher.js --- */
/* Legacy #launcher removed on Core Search — top grid button uses CoreLauncher library directly. */
let lo = false;
function setLauncher() {
  lo = false;
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const lm = $('#lmenu');
    if (lm) lm.classList.remove('open');
  }
});

/* ===== routing ===== */
/* Home appearance controls: visible only while the home page is at rest at the top. */
(function () {
  const sync = () => {
    const home = document.body.classList.contains('on-home');
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.classList.toggle('home-scrolled', home && y > 4);
  };
  addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync, { passive: true });
  addEventListener('pageshow', sync);
  addEventListener('core-route-change', () => {
    sync();
    requestAnimationFrame(sync);
  });
  sync();
})();
