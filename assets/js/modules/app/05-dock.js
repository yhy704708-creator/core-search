/* --- modules/app/05-dock.js --- */
/* Core Search — Launcher Grid + Dedicated Search Section Cards (#scHub) & More Categories Overlay (#scMoreOverlay) */
const ACCOUNT_PAGE = 'https://account.core.kz.ci/#/account';
const activeAccount = () => {
  try {
    return window.CoreAuth && typeof window.CoreAuth.getActiveAccount === 'function'
      ? window.CoreAuth.getActiveAccount()
      : null;
  } catch (e) {
    return null;
  }
};
const accountInitial = (acct) => {
  const s = String((acct && (acct.name || acct.username)) || 'C').trim();
  return (Array.from(s)[0] || 'C').toUpperCase();
};
const accountLetter = (acct) => {
  const s = document.createElement('span');
  s.className = 'core-acct-tile-letter';
  s.style.setProperty('--av-bg', acct.color || '#1a79f8');
  s.textContent = accountInitial(acct);
  return s;
};
const accountPhoto = (acct) => {
  const i = document.createElement('img');
  i.className = 'core-acct-tile-img';
  i.alt = '';
  i.referrerPolicy = 'no-referrer';
  i.src = acct.avatar;
  i.addEventListener('error', () => i.replaceWith(accountLetter(acct)), { once: true });
  return i;
};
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

const SC_RESEARCH_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="res-b-__U__" x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7cb8ff"/><stop offset="1" stop-color="#2257d6"/></linearGradient><linearGradient id="res-g-__U__" x1="36" y1="36" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#f26d14"/></linearGradient></defs><ellipse cx="48" cy="48" rx="33" ry="14" transform="rotate(-30 48 48)" stroke="url(#res-b-__U__)" stroke-width="5.5"/><ellipse cx="48" cy="48" rx="33" ry="14" transform="rotate(30 48 48)" stroke="#16a39a" stroke-width="5.5"/><circle cx="48" cy="48" r="9.5" fill="url(#res-g-__U__)"/></svg>';

const SC_VISUAL_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="vis-b-__U__" x1="18" y1="18" x2="78" y2="78" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#69b2ff"/><stop offset="1" stop-color="#4e46e5"/></linearGradient></defs><path d="M20 34v-6a8 8 0 0 1 8-8h8M60 20h8a8 8 0 0 1 8 8v6M76 62v6a8 8 0 0 1-8 8h-8M36 76h-8a8 8 0 0 1-8-8v-6" stroke="url(#vis-b-__U__)" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="48" r="13" fill="url(#vis-b-__U__)"/><circle cx="63" cy="33" r="4.5" fill="#f58216"/></svg>';

const SC_TRACE_SVG =
  '<svg class="core-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true"><circle cx="48" cy="48" r="32" stroke="#1a73e8" stroke-width="6" stroke-dasharray="52 140" stroke-linecap="round"/><path d="M18 50h14l8-20 13 38 10-26h15" stroke="#0f9d8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* 6 Primary Search Section Cards shown under the search bar (3x2 desktop/tablet, 2x2+More or 2-col mobile) */
const SEARCH_HUB_CARDS = [
  { id: 'categories', i18n: 'cats', n: 'Categories', svg: SC_CATS_SVG, action: 'categories' },
  {
    id: 'ai',
    i18n: 'aiCard',
    n: 'Core AI',
    subI18n: 'aiCardSub',
    sub: 'Core Search',
    svg: SC_AI_SVG,
    action: 'ai',
  },
  { id: 'images', i18n: 'imagesCard', n: 'Images', svg: SC_IMAGES_SVG, action: 'images' },
  { id: 'videos', i18n: 'videosCard', n: 'Videos', svg: SC_VIDEO_SVG, action: 'videos' },
  { id: 'audio', i18n: 'audioCard', n: 'Audio', svg: SC_AUDIO_SVG, action: 'audio' },
  { id: 'islam', i18n: 'islamic', n: 'Islamic Search', svg: ISLAM_SVG, action: 'islam' },
];

/* Extended Search Sections inside the dedicated More Categories overlay (#scMoreOverlay) */
const SEARCH_MORE_ITEMS = [
  ...SEARCH_HUB_CARDS,
  { id: 'research', i18n: 'researchCard', n: 'Research & Science', svg: SC_RESEARCH_SVG, action: 'research' },
  { id: 'visual', i18n: 'visualCard', n: 'Visual Search', svg: SC_VISUAL_SVG, action: 'visual' },
  { id: 'trace', i18n: 'traceCard', n: 'Core Trace', svg: SC_TRACE_SVG, action: 'trace' },
  { id: 'news', i18n: 'newsCard', n: 'News Search', svg: NEWS_SVG, soon: true },
  { id: 'maps', i18n: 'mapsApp', n: 'Core Maps', svg: MAPS_SVG, soon: true },
  { id: 'translate', i18n: 'translateApp', n: 'Translate', svg: TRANSLATE_SVG, soon: true },
];

function openSearchHubAction(action) {
  const q = String(($('#q') && $('#q').value) || '').trim();
  setScMore(false);
  if (action === 'ai') {
    CoreRoute.hash = '#/ai' + (q ? '?q=' + encodeURIComponent(q) : '?mode=deep');
    return;
  }
  if (action === 'categories') {
    CoreRoute.hash = '#/search?tab=categories' + (q ? '&q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'images') {
    if (q && typeof Image11 !== 'undefined') Image11.search(q, '');
    else CoreRoute.hash = '#/search?tab=images' + (q ? '&q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'videos') {
    if (q && typeof Video11 !== 'undefined') Video11.search(q, '');
    else CoreRoute.hash = '#/search?tab=videos' + (q ? '&q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'audio') {
    if (q && typeof Audio11 !== 'undefined') Audio11.search(q, '');
    else CoreRoute.hash = '#/search?tab=audio' + (q ? '&q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'islam') {
    CoreRoute.hash = '#/search?tab=islam' + (q ? '&q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'research') {
    CoreRoute.hash = '#/research' + (q ? '?q=' + encodeURIComponent(q) : '');
    return;
  }
  if (action === 'visual') {
    if (typeof Visual11 !== 'undefined') Visual11.go(q);
    else CoreRoute.hash = '#/search?tab=visual';
    return;
  }
  if (action === 'trace') {
    CoreRoute.hash = '#/trace';
  }
}

let scMoreOpen = false;
function setScMore(v) {
  scMoreOpen = Boolean(v);
  const el = $('#scMoreOverlay');
  if (!el) return;
  if (scMoreOpen) renderApps(true);
  document.body.classList.toggle('sc-more-on', scMoreOpen);
  el.setAttribute('aria-hidden', String(!scMoreOpen));
}
window.setScMore = setScMore;

const appEl = (a) => {
  const acct = a.id === 'account' ? activeAccount() : null;
  const url = a.id === 'account' ? ACCOUNT_PAGE : a.url;
  const e = document.createElement(url ? 'a' : 'button');
  e.className = 'app' + (a.cls ? ' ' + a.cls : '') + (acct ? ' is-signed' : '');
  if (url) {
    e.href = url;
    if (url.startsWith('#/')) {
      e.dataset.route = url;
    } else if (!url.startsWith('#') && a.id !== 'account') {
      e.target = '_blank';
      e.rel = 'noopener noreferrer';
    }
  } else e.type = 'button';
  const tile = document.createElement('span');
  tile.className = 'tile';
  if (acct) tile.append(acct.avatar ? accountPhoto(acct) : accountLetter(acct));
  else if (a.img) {
    const i = document.createElement('img');
    i.className = 'core-app-img';
    i.alt = '';
    i.decoding = 'async';
    i.src = a.img;
    tile.append(i);
  } else tile.innerHTML = coreIcon(a.svg);
  const name = document.createElement('span');
  name.className = 'core-app-name';
  const key = a.id === 'account' ? (acct ? 'accountApp' : 'createAccountApp') : a.i18n;
  if (key) name.dataset.i = key;
  name.textContent = a.id === 'account' && !acct ? 'Create account' : a.n;
  e.append(tile, name);
  return e;
};

function scCardEl(item, compact = false) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sc-card' + (item.soon ? ' is-soon' : '') + (compact ? ' is-overlay-card' : '');
  if (item.soon) btn.disabled = true;

  const iconWrap = document.createElement('span');
  iconWrap.className = 'sc-card-icon';
  iconWrap.innerHTML = coreIcon(item.svg);

  const body = document.createElement('span');
  body.className = 'sc-card-body';

  const title = document.createElement('strong');
  title.className = 'sc-card-title';
  title.dataset.i = item.i18n;
  title.textContent = item.n;
  body.append(title);

  if (item.subI18n) {
    const sub = document.createElement('small');
    sub.className = 'sc-card-sub';
    sub.dataset.i = item.subI18n;
    sub.textContent = item.sub || '';
    body.append(sub);
  } else if (item.soon) {
    const soon = document.createElement('small');
    soon.className = 'sc-card-soon';
    soon.dataset.i = 'soonTag';
    soon.textContent = 'Soon';
    body.append(soon);
  }

  btn.append(iconWrap, body);
  if (!item.soon) {
    btn.onclick = () => openSearchHubAction(item.action);
  }
  return btn;
}

const USE_KEY = 'core:apps:usage:v2';
const appUsage = () => {
  try {
    const v2 = JSON.parse(store.get(USE_KEY, 'null'));
    if (v2 && typeof v2 === 'object') return v2;
    return {};
  } catch (e) {
    return {};
  }
};

function renderApps(translate) {
  const hub = $('#scHub'),
    grid = $('#lgrid'),
    moreGrid = $('#scMoreGrid');

  if (grid) {
    grid.replaceChildren(...APPS.map(appEl));
  }

  if (hub) {
    /* Desktop, Tablet, and Mobile: 2 rows x 3 cards (all 6 cards) + More pill underneath.
       Mobile scales card padding, icon size, and typography so all 6 cards fit cleanly in 2 rows (3 x 2). */
    const cardsGrid = document.createElement('div');
    cardsGrid.className = 'sc-cards-grid';
    SEARCH_HUB_CARDS.forEach((c) => cardsGrid.append(scCardEl(c, false)));

    const moreWrap = document.createElement('div');
    moreWrap.className = 'sc-more-row';
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'sc-more-btn';
    moreBtn.innerHTML =
      `<span class="sc-more-ico">${coreIcon(MORE_SVG)}</span>` +
      `<span data-i="more">More</span>` +
      `<svg class="sc-more-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`;
    moreBtn.onclick = () => setScMore(true);
    moreWrap.append(moreBtn);

    hub.replaceChildren(cardsGrid, moreWrap);
  }

  if (moreGrid) {
    moreGrid.replaceChildren(...SEARCH_MORE_ITEMS.map((c) => scCardEl(c, true)));
  }

  if (translate) {
    const curLang = typeof lang !== 'undefined' ? lang : 'en';
    const t = T[curLang] || T.en;
    document
      .querySelectorAll('#scHub [data-i],#lgrid [data-i],#scMoreOverlay [data-i]')
      .forEach((e) => {
        if (t[e.dataset.i]) e.textContent = t[e.dataset.i];
      });
  }
}

try {
  matchMedia('(max-width:640px)').addEventListener('change', () => renderApps(true));
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const backBtn = $('#scMoreBack');
  if (backBtn) backBtn.onclick = () => setScMore(false);
  const ov = $('#scMoreOverlay');
  if (ov) {
    ov.addEventListener('click', (e) => {
      if (e.target === ov) setScMore(false);
    });
  }
  const fullCats = $('#scMoreOpenCats');
  if (fullCats) fullCats.addEventListener('click', () => setScMore(false));
  renderApps(true);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && scMoreOpen) setScMore(false);
});

window.addEventListener('core-lang-change', () => renderApps(true));
window.addEventListener('core-account-change', () => renderApps(true));
window.addEventListener('core-route-change', () => setScMore(false));
renderApps(false);
