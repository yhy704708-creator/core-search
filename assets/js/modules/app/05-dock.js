/* --- modules/app/05-dock.js --- */
/* Core Search — Home Rectangular Section Cards (#scHub) + Full-Page Search Launcher (#v-more) */
let coreIconSeq = 0;
const coreIcon = (svg) => svg.replace(/__U__/g, 'u' + ++coreIconSeq);

/* Rich 3D-styled glyphs matching the Core app icon aesthetic */
const SC_CATS_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="cat-b-__U__" x1="14" y1="14" x2="46" y2="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#74b6ff"/><stop offset="1" stop-color="#0f5fe0"/></linearGradient><linearGradient id="cat-o-__U__" x1="50" y1="14" x2="82" y2="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffdf6b"/><stop offset="1" stop-color="#f26d14"/></linearGradient><linearGradient id="cat-t-__U__" x1="14" y1="50" x2="46" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#64e6dd"/><stop offset="1" stop-color="#0a8f88"/></linearGradient><linearGradient id="cat-p-__U__" x1="50" y1="50" x2="82" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a882ff"/><stop offset="1" stop-color="#5d34d6"/></linearGradient><filter id="cat-s-__U__" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.1"/><feOffset dy="2.2" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .04  0 0 0 0 .18  0 0 0 0 .5  0 0 0 .28 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#cat-s-__U__)"><rect x="14" y="14" width="30" height="30" rx="9" fill="url(#cat-b-__U__)"/><rect x="52" y="14" width="30" height="30" rx="9" fill="url(#cat-o-__U__)"/><rect x="14" y="52" width="30" height="30" rx="9" fill="url(#cat-t-__U__)"/><rect x="52" y="52" width="30" height="30" rx="15" fill="url(#cat-p-__U__)"/></g><rect x="20" y="20" width="14" height="5" rx="2.5" fill="#fff" fill-opacity=".42"/><rect x="58" y="20" width="14" height="5" rx="2.5" fill="#fff" fill-opacity=".42"/><rect x="20" y="58" width="14" height="5" rx="2.5" fill="#fff" fill-opacity=".42"/><path d="M67 60v14M60 67h14" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/></svg>';

const SC_AI_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="ai-m-__U__" x1="14" y1="14" x2="82" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3da2ff"/><stop offset=".52" stop-color="#3d5af1"/><stop offset="1" stop-color="#a83df5"/></linearGradient><linearGradient id="ai-g-__U__" x1="58" y1="12" x2="84" y2="38" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe270"/><stop offset="1" stop-color="#ff7a18"/></linearGradient><linearGradient id="ai-c-__U__" x1="14" y1="58" x2="36" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#68ebe2"/><stop offset="1" stop-color="#0b968f"/></linearGradient><filter id="ai-s-__U__" x="-22%" y="-22%" width="144%" height="152%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4"/><feOffset dy="2.4" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .08  0 0 0 0 .14  0 0 0 0 .52  0 0 0 .32 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#ai-s-__U__)"><path d="M46 13c3.4 17.4 9.2 23.2 26.6 26.6C55.2 43 49.4 48.8 46 66.2 42.6 48.8 36.8 43 19.4 39.6 36.8 36.2 42.6 30.4 46 13Z" fill="url(#ai-m-__U__)"/><path d="M72 13c1.3 6.5 3.5 8.7 10 10-6.5 1.3-8.7 3.5-10 10-1.3-6.5-3.5-8.7-10-10 6.5-1.3 8.7-3.5 10-10Z" fill="url(#ai-g-__U__)"/><path d="M25 58c1.2 5.8 3.2 7.8 9 9-5.8 1.2-7.8 3.2-9 9-1.2-5.8-3.2-7.8-9-9 5.8-1.2 7.8-3.2 9-9Z" fill="url(#ai-c-__U__)"/></g><circle cx="46" cy="39.6" r="5.2" fill="#fff" fill-opacity=".92"/></svg>';

const SC_IMAGES_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="img-b-__U__" x1="12" y1="16" x2="84" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6cb3ff"/><stop offset=".55" stop-color="#1a75f5"/><stop offset="1" stop-color="#0b4fc4"/></linearGradient><linearGradient id="img-sun-__U__" x1="24" y1="26" x2="44" y2="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe474"/><stop offset="1" stop-color="#f5761a"/></linearGradient><linearGradient id="img-mt-__U__" x1="20" y1="44" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6ae8df"/><stop offset="1" stop-color="#0b928b"/></linearGradient><filter id="img-s-__U__" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dy="2.2" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .04  0 0 0 0 .18  0 0 0 0 .5  0 0 0 .30 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#img-s-__U__)"><rect x="12" y="16" width="72" height="64" rx="16" fill="url(#img-b-__U__)"/></g><circle cx="33" cy="36" r="9.5" fill="url(#img-sun-__U__)"/><path d="M16 74l21-22 14 14 11-12 18 20a12 12 0 0 1-8 6H24a12 12 0 0 1-8-6Z" fill="url(#img-mt-__U__)"/><path d="M22 24h22" stroke="#fff" stroke-opacity=".38" stroke-width="3.6" stroke-linecap="round"/></svg>';

const SC_VIDEO_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="vid-r-__U__" x1="12" y1="18" x2="84" y2="78" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8364"/><stop offset=".5" stop-color="#f03e52"/><stop offset="1" stop-color="#b81d48"/></linearGradient><linearGradient id="vid-b-__U__" x1="18" y1="14" x2="78" y2="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6fb3ff"/><stop offset="1" stop-color="#1a6ef2"/></linearGradient><filter id="vid-s-__U__" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dy="2.2" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .3  0 0 0 0 .06  0 0 0 0 .14  0 0 0 .28 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#vid-s-__U__)"><rect x="18" y="14" width="60" height="16" rx="7" fill="url(#vid-b-__U__)"/><rect x="12" y="24" width="72" height="54" rx="15" fill="url(#vid-r-__U__)"/></g><path d="m41 39 20 12-20 12V39Z" fill="#fff"/><rect x="22" y="31" width="18" height="4.5" rx="2.25" fill="#fff" fill-opacity=".38"/></svg>';

const SC_AUDIO_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="aud-bg-__U__" x1="14" y1="14" x2="82" y2="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5ce4db"/><stop offset=".52" stop-color="#1497a6"/><stop offset="1" stop-color="#1554c7"/></linearGradient><linearGradient id="aud-y-__U__" x1="44" y1="22" x2="52" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe57a"/><stop offset="1" stop-color="#ff8a1e"/></linearGradient><filter id="aud-s-__U__" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dy="2.2" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .04  0 0 0 0 .2  0 0 0 0 .42  0 0 0 .30 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#aud-s-__U__)"><rect x="14" y="14" width="68" height="68" rx="18" fill="url(#aud-bg-__U__)"/></g><rect x="25" y="40" width="7" height="16" rx="3.5" fill="#fff" fill-opacity=".9"/><rect x="36" y="30" width="7" height="36" rx="3.5" fill="#fff"/><rect x="47" y="22" width="7" height="52" rx="3.5" fill="url(#aud-y-__U__)"/><rect x="58" y="33" width="7" height="30" rx="3.5" fill="#fff"/><rect x="69" y="42" width="5" height="12" rx="2.5" fill="#fff" fill-opacity=".85"/></svg>';

const SC_WEATHER_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="wx-sun-__U__" x1="20" y1="16" x2="54" y2="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe570"/><stop offset="1" stop-color="#f57c18"/></linearGradient><linearGradient id="wx-cld-__U__" x1="24" y1="40" x2="82" y2="78" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7bc4ff"/><stop offset=".55" stop-color="#1f7bf5"/><stop offset="1" stop-color="#0d54c8"/></linearGradient><filter id="wx-s-__U__" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dy="2.2" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .04  0 0 0 0 .18  0 0 0 0 .48  0 0 0 .28 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#wx-s-__U__)"><circle cx="36" cy="34" r="16" fill="url(#wx-sun-__U__)"/><path d="M32 76h36a14 14 0 0 0 1.6-27.9A19 19 0 0 0 33 44.5 12.8 12.8 0 0 0 32 76Z" fill="url(#wx-cld-__U__)"/></g><path d="M35 55c2.2-4.6 7-7.5 12.5-7.5" stroke="#fff" stroke-opacity=".46" stroke-width="3.2" stroke-linecap="round"/></svg>';

const SC_RESEARCH_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="res-b-__U__" x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7cb8ff"/><stop offset="1" stop-color="#2257d6"/></linearGradient><linearGradient id="res-g-__U__" x1="36" y1="36" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#f26d14"/></linearGradient></defs><ellipse cx="48" cy="48" rx="33" ry="14" transform="rotate(-30 48 48)" stroke="url(#res-b-__U__)" stroke-width="5.5"/><ellipse cx="48" cy="48" rx="33" ry="14" transform="rotate(30 48 48)" stroke="#16a39a" stroke-width="5.5"/><circle cx="48" cy="48" r="9.5" fill="url(#res-g-__U__)"/></svg>';

const SC_VISUAL_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="vis-b-__U__" x1="18" y1="18" x2="78" y2="78" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#69b2ff"/><stop offset="1" stop-color="#4e46e5"/></linearGradient></defs><path d="M20 34v-6a8 8 0 0 1 8-8h8M60 20h8a8 8 0 0 1 8 8v6M76 62v6a8 8 0 0 1-8 8h-8M36 76h-8a8 8 0 0 1-8-8v-6" stroke="url(#vis-b-__U__)" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="48" r="13" fill="url(#vis-b-__U__)"/><circle cx="63" cy="33" r="4.5" fill="#f58216"/></svg>';

const SC_TRACE_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><circle cx="48" cy="48" r="32" stroke="#1a73e8" stroke-width="6" stroke-dasharray="52 140" stroke-linecap="round"/><path d="M18 50h14l8-20 13 38 10-26h15" stroke="#0f9d8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Full catalog of real active Search sections (NO "Soon" placeholders):
   Core AI, Categories, Search Image, Search Video, Search Islamic, Search Audio, Weather, Visual Search, Research & Science, Network Trace */
const SEARCH_SECTIONS_ALL = [
  {
    id: 'ai',
    i18n: 'aiCard',
    n: 'Core AI',
    kw: 'ai ذكاء اصطناعي core ai',
    svg: SC_AI_SVG,
    action: 'ai',
  },
  {
    id: 'categories',
    i18n: 'cats',
    n: 'Categories',
    kw: 'categories تصنيفات اقسام',
    svg: SC_CATS_SVG,
    action: 'categories',
  },
  {
    id: 'images',
    i18n: 'imagesCard',
    n: 'Search Image',
    kw: 'image images صور سيرش ايمج',
    svg: SC_IMAGES_SVG,
    action: 'images',
  },
  {
    id: 'videos',
    i18n: 'videosCard',
    n: 'Search Video',
    kw: 'video videos فيديو سيرش فيديو',
    svg: SC_VIDEO_SVG,
    action: 'videos',
  },
  {
    id: 'islam',
    i18n: 'islamic',
    n: 'Search Islamic',
    kw: 'islamic islam إسلامي بحث اسلامي قرآن حديث',
    svg: ISLAM_SVG,
    action: 'islam',
  },
  {
    id: 'audio',
    i18n: 'audioCard',
    n: 'Search Audio',
    kw: 'audio صوتيات صوت سيرش اوديو',
    svg: SC_AUDIO_SVG,
    action: 'audio',
  },
  {
    id: 'weather',
    i18n: 'weatherCard',
    n: 'Weather & Climate',
    kw: 'weather climate طقس مناخ مدن',
    svg: SC_WEATHER_SVG,
    action: 'weather',
  },
  {
    id: 'visual',
    i18n: 'visualCard',
    n: 'Visual Search',
    kw: 'visual lens بحث بالصور كاميرا',
    svg: SC_VISUAL_SVG,
    action: 'visual',
  },
  {
    id: 'research',
    i18n: 'researchCard',
    n: 'Research & Science',
    kw: 'research science ابحاث علوم اوراق علمية',
    svg: SC_RESEARCH_SVG,
    action: 'research',
  },
  {
    id: 'trace',
    i18n: 'traceCard',
    n: 'Network Trace',
    kw: 'trace network تتبع الشبكة',
    svg: SC_TRACE_SVG,
    action: 'trace',
  },
];

function homeCardCount() {
  if (typeof matchMedia !== 'function') return 8;
  if (matchMedia('(max-width:640px)').matches) return 4; // Mobile: 2 columns x 2 rows = 4 rectangular cards
  if (matchMedia('(max-width:1024px)').matches) return 6; // Tablet: 3 columns x 2 rows = 6 rectangular cards
  return 8; // Desktop: 4 columns x 2 rows = 8 rectangular cards
}

function openSearchHubAction(action, customQuery) {
  const rawQ =
    customQuery !== undefined
      ? String(customQuery || '').trim()
      : String(($('#q') && $('#q').value) || '').trim();

  if (action === 'ai') {
    CoreRoute.hash = '#/ai' + (rawQ ? '?q=' + encodeURIComponent(rawQ) : '?mode=deep');
    return;
  }
  if (action === 'categories') {
    CoreRoute.hash = '#/search?tab=categories' + (rawQ ? '&q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'images') {
    if (rawQ && typeof Image11 !== 'undefined') Image11.search(rawQ, '');
    else CoreRoute.hash = '#/search?tab=images' + (rawQ ? '&q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'videos') {
    if (rawQ && typeof Video11 !== 'undefined') Video11.search(rawQ, '');
    else CoreRoute.hash = '#/search?tab=videos' + (rawQ ? '&q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'audio') {
    if (rawQ && typeof Audio11 !== 'undefined') Audio11.search(rawQ, '');
    else CoreRoute.hash = '#/search?tab=audio' + (rawQ ? '&q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'islam') {
    CoreRoute.hash = '#/search?tab=islam' + (rawQ ? '&q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'weather') {
    CoreRoute.hash = '#/weather' + (rawQ ? '?city=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'research') {
    CoreRoute.hash = '#/research' + (rawQ ? '?q=' + encodeURIComponent(rawQ) : '');
    return;
  }
  if (action === 'visual') {
    if (typeof Visual11 !== 'undefined') Visual11.go(rawQ);
    else CoreRoute.hash = '#/search?tab=visual';
    return;
  }
  if (action === 'trace') {
    CoreRoute.hash = '#/trace';
  }
}

function scCardEl(item, inLauncherPage = false) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sc-card' + (inLauncherPage ? ' is-launcher-card' : '');
  btn.dataset.kw = (item.n + ' ' + (item.kw || '')).toLowerCase();

  const iconWrap = document.createElement('span');
  iconWrap.className = 'sc-card-icon';
  iconWrap.innerHTML = coreIcon(item.svg);

  const body = document.createElement('span');
  body.className = 'sc-card-body';

  const title = document.createElement('strong');
  title.className = 'sc-card-title';
  title.dataset.i = item.i18n;
  if (/^(aiCard|imagesCard|videosCard|audioCard|islamic)$/.test(item.i18n)) {
    title.dir = 'ltr';
  }
  title.textContent = item.n;
  body.append(title);

  btn.append(iconWrap, body);
  btn.onclick = () => {
    const qFromMore =
      inLauncherPage && $('#scMoreQ') ? String($('#scMoreQ').value || '').trim() : undefined;
    openSearchHubAction(item.action, qFromMore);
  };
  return btn;
}

function filterMoreGrid(term) {
  const moreGrid = $('#scMoreGrid');
  if (!moreGrid) return;
  const q = String(term || '')
    .trim()
    .toLowerCase();
  [...moreGrid.children].forEach((card) => {
    const text = (card.textContent + ' ' + (card.dataset.kw || '')).toLowerCase();
    card.hidden = Boolean(q && !text.includes(q));
  });
}

function renderApps(translate) {
  const hub = $('#scHub'),
    moreGrid = $('#scMoreGrid');

  if (hub) {
    const curLang = typeof lang !== 'undefined' ? lang : 'en';
    hub.dir = /^(ar|ur|fa)$/i.test(curLang) ? 'rtl' : 'ltr';
    const visibleCards = SEARCH_SECTIONS_ALL.slice(0, homeCardCount());
    const cardsGrid = document.createElement('div');
    cardsGrid.className = 'sc-cards-grid';
    visibleCards.forEach((c) => cardsGrid.append(scCardEl(c, false)));

    const moreWrap = document.createElement('div');
    moreWrap.className = 'sc-more-row';
    const moreBtn = document.createElement('a');
    moreBtn.href = '/more/';
    moreBtn.dataset.route = '#/more';
    moreBtn.className = 'sc-more-btn';
    moreBtn.innerHTML =
      `<span class="sc-more-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` +
      `<span data-i="more">More</span>` +
      `<svg class="sc-more-tri" width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 2.2 9.4 6 3 9.8Z"/></svg>`;
    moreWrap.append(moreBtn);

    hub.replaceChildren(cardsGrid, moreWrap);
  }

  if (moreGrid) {
    moreGrid.replaceChildren(...SEARCH_SECTIONS_ALL.map((c) => scCardEl(c, true)));
    if ($('#scMoreQ') && $('#scMoreQ').value) filterMoreGrid($('#scMoreQ').value);
  }

  if (translate) {
    const curLang = typeof lang !== 'undefined' ? lang : 'en';
    const t = T[curLang] || T.en;
    document.querySelectorAll('#scHub [data-i],#v-more [data-i]').forEach((e) => {
      if (t[e.dataset.i]) e.textContent = t[e.dataset.i];
    });
    const mq = $('#scMoreQ');
    if (mq && t.scLauncherSearchPh) {
      mq.placeholder = t.scLauncherSearchPh;
      mq.setAttribute('aria-label', t.scLauncherSearchPh);
    }
  }
}

try {
  matchMedia('(max-width:640px)').addEventListener('change', () => renderApps(true));
  matchMedia('(max-width:1024px)').addEventListener('change', () => renderApps(true));
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const homeBack = $('#scHomeBack');
  if (homeBack) {
    homeBack.onclick = () => {
      CoreRoute.hash = '#/';
    };
  }
  const moreInput = $('#scMoreQ');
  if (moreInput) {
    moreInput.addEventListener('input', () => filterMoreGrid(moreInput.value));
  }
  const moreForm = $('#scMoreForm');
  if (moreForm) {
    moreForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = String((moreInput && moreInput.value) || '').trim();
      if (!q) return;
      if (typeof CoreSearch !== 'undefined' && typeof CoreSearch.submit === 'function') {
        void CoreSearch.submit(q);
      } else {
        CoreRoute.hash = '#/search?q=' + encodeURIComponent(q);
      }
    });
  }
  renderApps(true);
});

window.addEventListener('core-lang-change', () => renderApps(true));
window.addEventListener('core-account-change', () => renderApps(true));
renderApps(false);
