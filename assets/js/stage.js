/* Ardent product stage: full-screen featured-gift carousel with colour-morph transitions. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const money = (c) => '$' + (c / 100).toFixed(c % 100 ? 2 : 0);
  const AUTOPLAY_MS = 6500;
  const LUXE_ID = 'luxe-gift-box';

  /* ---------- Hero product art (swap for transparent PNG cutouts via "heroImage" in featured.json) ---------- */
  const ART = {
    dome: `
      <defs>
        <radialGradient id="dRose" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#FF4D6A"/><stop offset=".6" stop-color="#C8102E"/><stop offset="1" stop-color="#6E0618"/></radialGradient>
        <linearGradient id="dGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
        <linearGradient id="dWood" x1="0" y1="0" y2="1"><stop offset="0" stop-color="#8A4B2A"/><stop offset="1" stop-color="#3E1C0C"/></linearGradient>
        <radialGradient id="dGlow"><stop offset="0" stop-color="#FFE3A3" stop-opacity=".95"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="200" cy="372" rx="120" ry="14" fill="#000" opacity=".18"/>
      <path d="M92 330h216l-10 34H102z" fill="url(#dWood)"/>
      <ellipse cx="200" cy="330" rx="108" ry="14" fill="#A35E37"/>
      <path d="M200 318c-4-40-2-80 2-118" stroke="#2F6B3A" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M201 262c-30-6-46-24-44-40 24 0 42 14 44 40z" fill="#3E8A4B"/>
      <path d="M203 236c26-10 44-4 52 10-20 10-40 8-52-10z" fill="#2F6B3A"/>
      <g>
        <circle cx="200" cy="170" r="54" fill="url(#dRose)"/>
        <path d="M160 168c10-30 40-40 62-26-22-2-40 10-44 34z" fill="#8E0A22" opacity=".7"/>
        <path d="M244 160c-4 30-30 48-56 40 24-6 40-20 42-44z" fill="#7A0A1E" opacity=".6"/>
        <path d="M184 150c14-12 34-10 40 6-14-6-28-4-40-6z" fill="#FF8A9C" opacity=".55"/>
        <path d="M196 176c-6-12 4-22 16-16-8 0-14 6-16 16z" fill="#5A0414" opacity=".8"/>
        <path d="M150 190c6 24 30 40 52 38-30 8-58-10-52-38z" fill="#A40C28"/>
      </g>
      <g fill="url(#dGlow)">
        <circle cx="128" cy="236" r="12"/><circle cx="276" cy="214" r="12"/><circle cx="150" cy="120" r="10"/><circle cx="256" cy="282" r="12"/><circle cx="240" cy="96" r="9"/><circle cx="138" cy="296" r="11"/>
      </g>
      <g fill="#FFF4D2"><circle cx="128" cy="236" r="3"/><circle cx="276" cy="214" r="3"/><circle cx="150" cy="120" r="2.5"/><circle cx="256" cy="282" r="3"/><circle cx="240" cy="96" r="2.5"/><circle cx="138" cy="296" r="3"/></g>
      <path d="M112 328V140a88 88 0 0 1 176 0v188" fill="url(#dGlass)" stroke="#fff" stroke-opacity=".7" stroke-width="2.5"/>
      <path d="M130 300V150c0-30 16-56 40-70" stroke="#fff" stroke-opacity=".8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    bracelets: `
      <defs>
        <linearGradient id="bMetal" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FFF"/><stop offset=".35" stop-color="#C9C2E8"/><stop offset=".6" stop-color="#8C84B8"/><stop offset="1" stop-color="#F3EEFF"/></linearGradient>
        <linearGradient id="bRose" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FFE0D2"/><stop offset=".4" stop-color="#E8A38C"/><stop offset=".7" stop-color="#B86A55"/><stop offset="1" stop-color="#FFD8C8"/></linearGradient>
        <radialGradient id="bGlow"><stop offset="0" stop-color="#FF4F8B" stop-opacity=".9"/><stop offset="1" stop-color="#FF4F8B" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="200" cy="360" rx="130" ry="14" fill="#000" opacity=".3"/>
      <circle cx="200" cy="200" r="120" fill="url(#bGlow)" opacity=".55"/>
      <ellipse cx="160" cy="210" rx="92" ry="112" fill="none" stroke="url(#bMetal)" stroke-width="18" transform="rotate(-18 160 210)"/>
      <ellipse cx="240" cy="200" rx="92" ry="112" fill="none" stroke="url(#bRose)" stroke-width="18" transform="rotate(18 240 200)"/>
      <g transform="translate(200 108)">
        <circle r="38" fill="url(#bGlow)"/>
        <path d="M0 22C-26 4-34-6-34-16a17 17 0 0 1 34-6 17 17 0 0 1 34 6C34-6 26 4 0 22z" fill="#FF4F8B"/>
        <path d="M-20-18a10 10 0 0 1 14-2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
      </g>
      <g transform="translate(200 312)">
        <path d="M0 16C-18 3-24-4-24-11a12 12 0 0 1 24-4 12 12 0 0 1 24 4C24-4 18 3 0 16z" fill="#FFB3CC"/>
      </g>`,
    moon: `
      <defs>
        <radialGradient id="mBody" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFF6DA"/><stop offset=".55" stop-color="#F2C873"/><stop offset="1" stop-color="#B9782A"/></radialGradient>
        <radialGradient id="mHalo"><stop offset=".55" stop-color="#FFD98A" stop-opacity=".7"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
        <linearGradient id="mWood" x1="0" y1="0" y2="1"><stop offset="0" stop-color="#9A5B32"/><stop offset="1" stop-color="#4A2511"/></linearGradient>
      </defs>
      <circle cx="200" cy="180" r="170" fill="url(#mHalo)"/>
      <ellipse cx="200" cy="372" rx="110" ry="12" fill="#000" opacity=".18"/>
      <path d="M150 360h100l-14-46h-72z" fill="url(#mWood)"/>
      <circle cx="200" cy="180" r="128" fill="url(#mBody)"/>
      <g fill="#A8681F" opacity=".28">
        <circle cx="150" cy="140" r="22"/><circle cx="236" cy="118" r="12"/><circle cx="252" cy="214" r="28"/><circle cx="170" cy="240" r="14"/><circle cx="206" cy="176" r="8"/><circle cx="118" cy="196" r="9"/>
      </g>
      <g fill="#FFF6DA" opacity=".9"><path d="M200 214c-22-14-30-24-30-33a15 15 0 0 1 30-5 15 15 0 0 1 30 5c0 9-8 19-30 33z" opacity=".55"/></g>
      <circle cx="200" cy="180" r="128" fill="none" stroke="#FFF6DA" stroke-opacity=".6" stroke-width="2"/>`,
    necklace: `
      <defs>
        <linearGradient id="nChain" x1="0" x2="1"><stop offset="0" stop-color="#C7B8E6"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset="1" stop-color="#A99AD0"/></linearGradient>
        <linearGradient id="nHeart" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#D9C6FF"/><stop offset=".7" stop-color="#8A4FD8"/><stop offset="1" stop-color="#4A2290"/></linearGradient>
        <radialGradient id="nGlow"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <path d="M70 20C80 150 140 220 200 236 260 220 320 150 330 20" fill="none" stroke="url(#nChain)" stroke-width="5" stroke-dasharray="2 7" stroke-linecap="round"/>
      <path d="M70 20C80 150 140 220 200 236 260 220 320 150 330 20" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
      <circle cx="200" cy="246" r="9" fill="none" stroke="url(#nChain)" stroke-width="4"/>
      <ellipse cx="200" cy="378" rx="80" ry="10" fill="#000" opacity=".12"/>
      <g transform="translate(200 312)">
        <path d="M0 62C-64 18-82-8-82-30a40 40 0 0 1 82-16 40 40 0 0 1 82 16C82-8 64 18 0 62z" fill="url(#nHeart)"/>
        <path d="M0 62L-40 0 0-46 40 0z" fill="#fff" opacity=".18"/>
        <path d="M-82-30L-40 0M82-30L40 0M0 62V0" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
        <circle cx="0" cy="-6" r="22" fill="url(#nGlow)"/>
        <circle cx="0" cy="-6" r="5" fill="#fff"/>
      </g>
      <path d="M262 250l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#fff"/>`,
    bear: `
      <defs>
        <pattern id="rosePat" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#C42A20"/>
          <circle cx="11" cy="11" r="9" fill="#E2452B"/><path d="M6 11a5 5 0 0 1 10 0 3 3 0 0 1-6 0" fill="none" stroke="#8E160E" stroke-width="1.6"/>
          <circle cx="0" cy="0" r="6" fill="#D8361F"/><circle cx="22" cy="22" r="6" fill="#D8361F"/><circle cx="22" cy="0" r="6" fill="#D8361F"/><circle cx="0" cy="22" r="6" fill="#D8361F"/>
        </pattern>
        <radialGradient id="bShade" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      </defs>
      <ellipse cx="200" cy="376" rx="120" ry="14" fill="#000" opacity=".16"/>
      <g>
        <circle cx="128" cy="78" r="34"/><circle cx="272" cy="78" r="34"/>
        <circle cx="200" cy="136" r="78"/>
        <ellipse cx="200" cy="282" rx="104" ry="92"/>
        <ellipse cx="104" cy="242" rx="30" ry="44" transform="rotate(24 104 242)"/>
        <ellipse cx="296" cy="242" rx="30" ry="44" transform="rotate(-24 296 242)"/>
        <ellipse cx="140" cy="352" rx="40" ry="26"/><ellipse cx="260" cy="352" rx="40" ry="26"/>
      </g>
      <g fill="url(#rosePat)">
        <circle cx="128" cy="78" r="34"/><circle cx="272" cy="78" r="34"/>
        <ellipse cx="104" cy="242" rx="30" ry="44" transform="rotate(24 104 242)"/>
        <ellipse cx="296" cy="242" rx="30" ry="44" transform="rotate(-24 296 242)"/>
        <ellipse cx="200" cy="282" rx="104" ry="92"/>
        <ellipse cx="140" cy="352" rx="40" ry="26"/><ellipse cx="260" cy="352" rx="40" ry="26"/>
        <circle cx="200" cy="136" r="78"/>
      </g>
      <g fill="url(#bShade)"><circle cx="200" cy="136" r="78"/><ellipse cx="200" cy="282" rx="104" ry="92"/></g>
      <ellipse cx="200" cy="160" rx="30" ry="22" fill="#F2B7A8"/>
      <ellipse cx="200" cy="150" rx="10" ry="7" fill="#3A0A06"/>
      <circle cx="172" cy="122" r="7" fill="#2A0604"/><circle cx="228" cy="122" r="7" fill="#2A0604"/>
      <circle cx="174" cy="120" r="2" fill="#fff"/><circle cx="230" cy="120" r="2" fill="#fff"/>
      <path d="M150 214c30 16 70 16 100 0l-8 20c-26 10-58 10-84 0z" fill="#FFF1E6"/>
      <path d="M200 222l-18-12v24zM200 222l18-12v24z" fill="#FFF1E6"/>`,
  };

  const FLOATER = {
    petal: '<svg viewBox="0 0 40 40"><path d="M20 2C32 10 36 26 20 38 4 26 8 10 20 2z" fill="currentColor"/><path d="M20 6v28" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/></svg>',
    heart: '<svg viewBox="0 0 40 40"><path d="M20 35C6 25 2 18 2 12a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-4 13-18 23z" fill="currentColor"/></svg>',
    sparkle: '<svg viewBox="0 0 40 40"><path d="M20 0l4 16 16 4-16 4-4 16-4-16L0 20l16-4z" fill="currentColor"/></svg>',
    star: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="6" fill="currentColor"/><circle cx="20" cy="20" r="16" fill="currentColor" opacity=".18"/></svg>',
  };

  // Fixed floater layout so every slide feels composed, not random.
  const SPOTS = [
    { x: 30, y: 12, s: 54, blur: 0, d: 0.9 },
    { x: 30, y: 80, s: 110, blur: 8, d: 1.6 },
    { x: 46, y: 10, s: 30, blur: 0, d: 0.5 },
    { x: 66, y: 20, s: 46, blur: 2, d: 0.8 },
    { x: 61, y: 74, s: 38, blur: 0, d: 0.6 },
    { x: 90, y: 86, s: 90, blur: 10, d: 1.4 },
  ];

  const stage = $('#stage');
  if (!stage) return;
  let slides = [], products = [], index = 0, timer = null, qty = 1, busy = false;

  const els = {
    word: $('#stageWord'), floaters: $('#floaters'), product: $('#stageProduct'),
    count: $('#stageCount'), title: $('#stageTitle'), tagline: $('#stageTagline'),
    text: $('#stageText'), chips: $('#stageChips'), price: $('#stagePrice'),
    thumbs: $('#thumbs'), add: $('#cAdd'), qty: $('#cQty'), form: $('#customize'),
  };

  const productArt = (s) => (s.heroImage
    ? `<img src="${s.heroImage}" alt="" draggable="false">`
    : `<svg viewBox="0 0 400 400" aria-hidden="true">${ART[s.art]}</svg>`);

  function applyTheme(s) {
    const root = document.documentElement;
    root.style.setProperty('--stage-bg', s.bg);
    root.style.setProperty('--stage-ink', s.ink);
    root.style.setProperty('--stage-accent', s.accent);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', s.bg);
    const [r, g, b] = [1, 3, 5].map((k) => parseInt(s.bg.slice(k, k + 2), 16));
    stage.toggleAttribute('data-dark', 0.299 * r + 0.587 * g + 0.114 * b < 110);
  }

  function renderFloaters(s) {
    els.floaters.innerHTML = s.floaters.map((type, i) => {
      const p = SPOTS[i % SPOTS.length];
      return `<span class="floater" data-depth="${p.d}" style="left:${p.x}%;top:${p.y}%;width:${p.s}px;filter:blur(${p.blur}px);--i:${i}">${FLOATER[type]}</span>`;
    }).join('');
  }

  function priceOf(s) { return (products.find((p) => p.id === s.id) || {}).price || 0; }
  function luxePrice() { return (products.find((p) => p.id === LUXE_ID) || {}).price || 600; }

  function updateAddLabel() {
    const s = slides[index];
    const luxe = els.form.wrap.value === 'luxe';
    const total = (priceOf(s) + (luxe ? luxePrice() : 0)) * qty;
    els.add.textContent = `Add to bag · ${money(total)}`;
  }

  function render(i, dir = 1) {
    const s = slides[i];
    applyTheme(s);
    els.count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    els.title.textContent = s.title;
    els.tagline.textContent = s.tagline;
    els.text.textContent = s.copy;
    els.chips.innerHTML = s.chips.map((c) => `<li>${c}</li>`).join('');
    els.price.textContent = money(priceOf(s));
    els.word.textContent = s.word;
    els.word.parentElement.dataset.len = s.word.length;
    els.thumbs.querySelectorAll('.thumb').forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i ? 0 : -1;
    });
    renderFloaters(s);
    stage.style.setProperty('--dir', dir);
    updateAddLabel();
  }

  function go(next, dir) {
    if (busy || next === index) return;
    const n = (next + slides.length) % slides.length;
    dir = dir || (n > index ? 1 : -1);
    if (reduceMotion) { index = n; els.product.innerHTML = productArt(slides[n]); render(n, dir); return; }
    busy = true;
    stage.style.setProperty('--dir', dir);
    stage.classList.add('is-leaving');
    setTimeout(() => {
      index = n;
      els.product.innerHTML = productArt(slides[n]);
      render(n, dir);
      stage.classList.remove('is-leaving');
      stage.classList.add('is-entering');
      void stage.offsetWidth;
      stage.classList.remove('is-entering');
      busy = false;
    }, 420);
    restartTimer();
  }

  function restartTimer() {
    if (reduceMotion) return;
    clearTimeout(timer);
    stage.classList.remove('is-timing'); void stage.offsetWidth; stage.classList.add('is-timing');
    timer = setTimeout(() => go(index + 1, 1), AUTOPLAY_MS);
  }
  function pause() { clearTimeout(timer); stage.classList.remove('is-timing'); }

  function buildThumbs() {
    els.thumbs.innerHTML = slides.map((s, i) => `
      <button class="thumb" role="tab" style="--t-bg:${s.bg};--t-accent:${s.accent}" aria-label="${s.title}" data-i="${i}">
        <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/></svg>
        <span class="thumb-art">${productArt(s)}</span>
      </button>`).join('');
    els.thumbs.addEventListener('click', (e) => { const t = e.target.closest('.thumb'); if (t) go(Number(t.dataset.i)); });
    els.thumbs.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        go(index + (e.key === 'ArrowRight' ? 1 : -1), e.key === 'ArrowRight' ? 1 : -1);
        setTimeout(() => els.thumbs.querySelector('[aria-selected="true"]').focus(), 450);
      }
    });
  }

  function bindInteractions() {
    $('#prevSlide').addEventListener('click', () => go(index - 1, -1));
    $('#nextSlide').addEventListener('click', () => go(index + 1, 1));

    // Drag / swipe to explore
    let startX = null, startY = null;
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, input, label, a, form')) return;
      startX = e.clientX; startY = e.clientY;
    });
    window.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    });

    // Cursor parallax on floaters and product
    if (!reduceMotion && matchMedia('(hover: hover)').matches) {
      let raf = 0;
      stage.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = stage.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          stage.style.setProperty('--px', x.toFixed(3));
          stage.style.setProperty('--py', y.toFixed(3));
        });
      });
    }

    stage.addEventListener('mouseenter', pause);
    stage.addEventListener('mouseleave', restartTimer);
    stage.addEventListener('focusin', pause);
    stage.addEventListener('focusout', (e) => { if (!stage.contains(e.relatedTarget)) restartTimer(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? pause() : restartTimer()));

    // Customize panel
    els.form.addEventListener('click', (e) => {
      const b = e.target.closest('[data-step]');
      if (!b) return;
      qty = Math.max(1, Math.min(10, qty + Number(b.dataset.step)));
      els.qty.textContent = qty;
      updateAddLabel();
    });
    els.form.addEventListener('change', updateAddLabel);
    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const s = slides[index];
      const add = (id, n) => document.dispatchEvent(new CustomEvent('ardent:add', { detail: { id, qty: n } }));
      add(s.id, qty);
      if (els.form.wrap.value === 'luxe') add(LUXE_ID, qty);
      stage.classList.remove('added'); void stage.offsetWidth; stage.classList.add('added');
    });

    // Header sits on the stage colours until you scroll past it
    const header = $('#siteHeader');
    new IntersectionObserver(([en]) => header.classList.toggle('on-stage', en.intersectionRatio > 0.15), { threshold: [0, 0.15, 1] }).observe(stage);
  }

  Promise.all([fetch('/data/featured.json').then((r) => r.json()), fetch('/data/products.json').then((r) => r.json())])
    .then(([f, p]) => {
      slides = f; products = p;
      buildThumbs();
      els.product.innerHTML = productArt(slides[0]);
      render(0);
      bindInteractions();
      stage.classList.add('is-ready');
      restartTimer();
    })
    .catch(() => { stage.classList.add('is-ready'); });
})();
