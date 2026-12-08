/* --- modules/app/12-launcher.js --- */
/* Apps button: Core Search does not carry its own launcher any more. It calls
   Core's shared launcher library, which opens the apps page and its Back. */
// Kept for the other modules that close the apps panel on navigation.
function setLauncher(v) {
  if (!window.CoreLauncher) return;
  if (v) window.CoreLauncher.open();
  else window.CoreLauncher.close();
}
const gridBtnEl = $('#gridBtn');
if (gridBtnEl) {
  gridBtnEl.onclick = () => {
    if (window.CoreLauncher) window.CoreLauncher.toggle();
    else location.href = 'https://core.kz.ci/apps/';
  };
}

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
