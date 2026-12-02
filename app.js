/* Observatory — render + choreography. Vanilla JS, GSAP (ScrollTrigger, SplitText), Lenis. */
(() => {
  const D = window.PORTFOLIO;
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const narrow = () => innerWidth < 900;
  if (reduce) html.classList.add('no-motion');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const pad = (n) => String(n).padStart(2, '0');

  /* ───────── product glyphs ───────── */
  const GLYPH = {
    hawkeye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    halo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 1 1-6.36 2.64"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></svg>',
    umbra: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2.4A10 10 0 1 0 13.5 21.6 7.6 7.6 0 1 1 13.5 2.4z"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M6.5 10.8h2.6l1.5-3.3 2.2 6 1.5-2.7h3.2"/><path d="M9 20.5h6"/></svg>',
    cue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 11.5v-1M12 12.8v-3.6M15.5 11.5v-1"/></svg>',
    patchbay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="7" cy="8" r="2.6"/><circle cx="17" cy="16" r="2.6"/><path d="M7 10.6c0 5.2 10 .2 10 2.8"/></svg>',
    glassbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><rect x="9" y="9" width="6" height="6" rx="1.2" fill="currentColor" stroke="none"/></svg>',
    elyxis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3.5a8.5 8.5 0 1 1-7.6 4.7"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',
    imokay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.3-3 7.7-7 9.5-4-1.8-7-5.2-7-9.5V6z"/><path d="M8.6 12.2l2.3 2.3 4.6-4.8"/></svg>',
    leadshala: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 18.5C8 18.5 9 9.5 14 7.5"/><circle cx="17.2" cy="6.4" r="2.6" fill="currentColor" stroke="none"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.8" opacity=".6"/><path d="M12 12l6.3-6.3"/><circle cx="15.6" cy="9.1" r="1.3" fill="currentColor" stroke="none"/></svg>',
    mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9.5" opacity=".55"/><circle cx="12" cy="12" r="5.5" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" opacity=".7"/></svg>'
  };
  const AR = { hawkeye: '16 / 10', halo: '1600 / 1020', umbra: '16 / 10', pulse: '16 / 10', cue: '16 / 10', patchbay: '16 / 10', glassbox: '16 / 10', elyxis: '16 / 10', imokay: '16 / 10', leadshala: '16 / 10', radar: '16 / 10' };
  // Classification shown on every card and chapter: four products are internal tools built for Amazon Appstore & Fire TV
  // quality; the rest are independent, built outside Amazon on his own time.
  const KIND = (p) => p.kind === 'independent'
    ? { short: 'Independent', long: 'Independent product · built outside Amazon', cls: 'chip--ind' }
    : { short: 'Amazon internal', long: 'Internal tool · Amazon Appstore & Fire TV', cls: 'chip--int' };

  // Phone products are shown on a stage inside the same window, like HALO's floater: the capture keeps its own
  // proportions instead of being cropped to 16:10. frame: 'phone' (default for device: 'phone') or 'page' (a document).
  const frameOf = (p, s) => s.frame || (p.device === 'phone' ? 'phone' : '');
  const stage = (p, s, img, alt) => `<div class="phoneframe"><span class="pillframe__hint">${esc(s.hint || p.deviceHint || '')}</span>
      <div class="phone ${frameOf(p, s) === 'page' ? 'phone--page' : ''}"><img src="${img}" alt="${alt}" loading="lazy" decoding="async"></div>
      ${s.note ? `<p class="pillframe__note phoneframe__note">${esc(s.note)}</p>` : ''}</div>`;

  const luminance = (hex) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

  /* ───────── render: nav ───────── */
  function renderNav() {
    const nav = $('#nav');
    nav.innerHTML = `
      <a class="nav__brand" href="#top" data-go="#top">${GLYPH.mark}<span>Observatory</span></a>
      <span class="nav__sep"></span>
      <nav class="nav__links" aria-label="Chapters">
        ${D.products.map((p) => `<a class="nav__link" href="#${p.id}" data-go="#${p.id}" data-id="${p.id}" style="--acc-rgb:${p.accent}"><i></i>${esc(p.name)}</a>`).join('')}
        <a class="nav__link" href="#process" data-go="#process" data-id="process">Process</a>
      </nav>
      <span class="nav__sep"></span>
      <button class="nav__icon" type="button" id="kbdBtn" aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)">?</button>`;
  }

  /* ───────── render: hero orbit ───────── */
  function renderOrbit() {
    const orbit = $('#orbit');
    const r = 50; // percent radius
    orbit.innerHTML = `
      <div class="orbit__ring"></div><div class="orbit__ring orbit__ring--2"></div><div class="orbit__ring orbit__ring--3"></div>
      <div class="orbit__core" aria-hidden="true"></div>
      <div class="orbit__track">
        ${D.products.map((p, i) => { const a = -90 + i * (360 / D.products.length); const x = 50 + r * Math.cos(a * Math.PI / 180); const y = 50 + r * Math.sin(a * Math.PI / 180);
          return `<a class="orbit__sat" href="#${p.id}" data-go="#${p.id}" style="left:${x}%;top:${y}%;--acc-rgb:${p.accent}" aria-label="Open ${esc(p.name)}"><span class="inner">${GLYPH[p.glyph]}</span><span class="orbit__label">${esc(p.name)}</span></a>`; }).join('')}
      </div>
      <div class="orbit__caption">${['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][D.products.length - 1] || D.products.length} instruments · one observatory</div>`;
  }

  /* ───────── render: shelf ───────── */
  function renderShelf() {
    $('#shelfTrack').innerHTML = D.products.map((p) => `
      <a class="card" href="#${p.id}" data-go="#${p.id}" style="--acc-rgb:${p.accent}">
        <div class="card__shot ${p.device === 'phone' ? 'card__shot--phone' : ''}"><img src="${p.heroShot}" alt="${esc(p.name)} — overview" decoding="async" draggable="false"></div>
        <span class="card__go" aria-hidden="true">↓</span>
        <div class="card__head"><span class="card__glyph">${GLYPH[p.glyph]}</span><div class="card__name">${esc(p.name)}<small>${esc(p.index)} · ${esc(p.period)}</small></div></div>
        <p class="card__kicker">${esc(p.kicker)}</p>
        <div class="card__chips"><span class="chip ${KIND(p).cls}"><i class="dot"></i>${KIND(p).short}</span><span class="chip">${esc(p.platform)}</span><span class="chip">${p.scenes.length} ${p.concept ? 'concept boards' : 'screens'}</span>${p.concept ? '<span class="chip chip--warn"><i class="dot"></i>In build</span>' : ''}</div>
      </a>`).join('');
  }

  /* ───────── render: marquee ───────── */
  function renderMarquee() {
    const group = D.principles.map((t) => `<span>${esc(t)}</span>`).join('');
    $('#marquee').innerHTML = `<div class="marquee__group">${group}</div><div class="marquee__group" aria-hidden="true">${group}</div>`;
  }

  /* ───────── render: window frame ───────── */
  const windowFrame = (inner, title, cls = '', ar = '16 / 10', concept = false) => `
    <div class="window ${cls}" style="--ar:${ar}"><div class="window__in">
      <div class="window__bar"><div class="window__lights"><i></i><i></i><i></i></div><div class="window__title">${title}</div><div class="window__end">${concept ? '<span class="window__chip">Concept</span>' : ''}</div></div>
      <div class="window__body">${inner}</div>
    </div></div>`;

  /* ───────── render: live demos ───────── */
  function demo(p) {
    switch (p.system.demo) {
      case 'radar': return `<div class="demo demo--radar" data-demo="radar"><span class="demo__label">Idle browser pane</span><div class="demo__grid"></div>
        <div class="radar"><i class="radar__ring"></i><i class="radar__ring"></i><i class="radar__ring"></i><i class="radar__cross"></i><i class="radar__sweep"></i>
          <i class="radar__blip" style="left:28%;top:34%"></i><i class="radar__blip" style="left:66%;top:62%"></i><i class="radar__blip" style="left:58%;top:22%"></i>
          <div class="radar__card"><i></i><span>The agent's browser appears here — you see exactly what it sees.</span></div></div>
        <div class="demo__pill" data-on="0"><i></i><span class="is-on">Fast</span><span>Deep Search</span><span>Metadata only</span></div></div>`;
      case 'floater': return `<div class="demo demo--floater" data-demo="floater"><span class="demo__label">Floater · device state</span><div class="demo__grid"></div>
        <div class="floater"><i class="floater__ring"></i><i class="floater__dot"></i></div><i class="floater__edge"></i>
        <div class="demo__states"><button type="button" class="is-on" data-state="ok">attached</button><button type="button" data-state="amber">unauthorised</button><button type="button" data-state="dry">dry</button></div>
        <button type="button" class="demo__btn">▷ Primary</button></div>`;
      case 'kpi': return `<div class="demo demo--kpi" data-demo="kpi"><span class="demo__label">KPI card · chart twin</span><div class="demo__grid"></div>
        <div class="kpi"><div class="kpi__eyebrow">Suppressed apps <i></i></div><div class="kpi__value" data-count="122183">0</div><div class="kpi__sub">17 Sep 2026 · Tablet-compatible apps</div>
          <div class="kpi__bars">${[.92, .86, .5, .62, .42, .28, .32, .14].map((h, i) => `<i style="--h:${h};--i:${i}"></i>`).join('')}</div></div></div>`;
      case 'pulse': return `<div class="demo demo--pulse" data-demo="pulse"><span class="demo__label">Brand · controls · save state</span><div class="demo__grid"></div>
        <div class="pulse"><div class="pulse__brand"><span class="pulse__tile">${GLYPH.pulse}</span>Pulse</div>
          <svg class="pulse__line" viewBox="0 0 220 56" aria-hidden="true"><path d="M2 30h40l8-18 10 36 10-28 8 10h30l8-14 10 26 8-12h78"/></svg>
          <div class="pulse__seg" data-on="0"><i></i><span class="is-on">This week</span><span>Trends</span><span>Testers</span></div>
          <div class="pulse__row"><span class="pulse__avatar">SN</span><span class="pulse__meter"><i></i></span><span class="pulse__saved">saved ✓</span></div></div></div>`;
      case 'overlay': return `<div class="demo demo--overlay" data-demo="overlay"><span class="demo__label">Overlay · streaming answer</span><div class="demo__grid"></div>
        <div class="ovd"><div class="ovd__hd"><span class="ovd__mark">C</span><b>Cue</b><span class="ovd__chip"><i></i>Listening</span><span class="ovd__bars"><i></i><i></i><i></i><i></i><i></i></span></div>
          <div class="ovd__q"><em>Priya R.</em>Tell me about a time you had to push back on a product decision?</div>
          <div class="ovd__a"><span class="ovd__text" data-text="At Amazon I was asked to approve a listing audit that marked an app clean on a single screenshot check. I pushed back because the policy required two independent signals, showed three prior cases, and offered to own the fix."></span><i class="ovd__caret"></i></div>
          <div class="ovd__src"><span>résumé · §2</span><span>JD · ownership</span><span>STAR notes</span></div></div></div>`;
      case 'patch': return `<div class="demo demo--patch" data-demo="patch"><span class="demo__label">Two nodes · one wire</span><div class="demo__grid"></div>
        <div class="patch">
          <div class="pnode pnode--text" style="--pn: 52 211 153"><div class="pnode__hd"><i>≡</i><b>Text</b><small>2 variables</small></div><div class="pnode__body"><span class="pnode__eyebrow">text</span><code>Summarise {{document}}<br>for {{audience}}.<br>Three sentences.</code></div>
            <span class="pport pport--in" style="top:46px"><em>document</em></span><span class="pport pport--in" style="top:68px"><em>audience</em></span><span class="pport pport--out" style="top:46px"></span></div>
          <svg class="pwire" viewBox="0 0 48 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14 C 22 14, 26 40, 48 40"/></svg>
          <div class="pnode pnode--llm" style="--pn: 167 139 250"><div class="pnode__hd"><i>✦</i><b>LLM</b></div><div class="pnode__body"><span class="pnode__eyebrow">model</span><span class="pnode__field">gpt-4o <i>▾</i></span><span class="pnode__eyebrow">temperature</span><span class="pnode__field">0.7</span></div>
            <span class="pport pport--in" style="top:46px"><em>system</em></span><span class="pport pport--in" style="top:72px"><em>prompt</em></span><span class="pport pport--out" style="top:58px"></span></div>
        </div>
        <div class="patch__bar"><span>7 nodes · 5 connections</span><b>Submit</b></div></div>`;
      case 'feed': return `<div class="demo demo--feed" data-demo="feed"><span class="demo__label">Activity feed · the human gate</span><div class="demo__grid"></div>
        <div class="feed">
          <div class="feed__status"><span class="feed__pill is-wait"><i></i><span class="feed__pilltext">waiting for you</span></span><span class="feed__tokens">step 2 / 40</span></div>
          <div class="feed__step"><span class="feed__n">01</span><div><code class="feed__act">navigate → /sandbox <b>✓</b></code><p>The goal names the client billing portal and says the credentials are on the sign-in page. I’ll open it and read before touching anything.</p></div></div>
          <div class="feed__gate"><span class="feed__wants"><i></i>The agent wants to:</span><code class="feed__act">type "demo" into [1]</code><p>Types “demo” into field [1].</p>
            <div class="feed__btns"><button type="button" class="feed__approve">Approve</button><button type="button" class="feed__reject">Reject…</button><span class="feed__keys">↵ approve · esc reject</span></div></div>
          <div class="feed__done"><span class="feed__n">02</span><div><code class="feed__act">type "demo" into [1] <b>✓</b></code><p><b class="feed__you">You</b> approved this step.</p></div></div>
        </div></div>`;
      case 'iris': return `<div class="demo demo--iris" data-demo="iris"><span class="demo__label">Verdict ring · never closes</span><div class="demo__grid"></div>
        <div class="iris"><svg class="iris__ring" viewBox="0 0 140 140" aria-hidden="true"><defs><linearGradient id="irisG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#58C7FF"/><stop offset=".5" stop-color="#5E6BFF"/><stop offset="1" stop-color="#A06BFF"/></linearGradient></defs>
            <circle class="iris__track" cx="70" cy="70" r="58"/><circle class="iris__arc" cx="70" cy="70" r="58" pathLength="100" stroke="url(#irisG)"/></svg>
          <div class="iris__core"><b class="iris__pct" data-count="78">0%</b><small>probability</small></div></div>
        <div class="iris__chip">Likely helped</div>
        <div class="iris__range"><span>Honest range · +0.4 to +2.1 points</span><i class="iris__band"><b></b><em></em></i><span class="iris__ends"><em>made it worse</em><em>zero</em><em>helped</em></span></div></div>`;
      case 'checkin': return `<div class="demo demo--checkin" data-demo="checkin"><span class="demo__label">Daily check-in · tap it</span><div class="demo__grid"></div>
        <div class="ci"><span class="ci__status"><i></i>Protection active</span>
          <div class="ci__pending"><b>Time to check in</b><p>Let your family know you're okay. One tap is all it takes.</p><button type="button" class="ci__btn">✓ Tap to log</button></div>
          <div class="ci__done"><b><span class="ci__shield">${GLYPH.imokay}</span>All clear today</b><p>Your family knows you're safe. Next check-in tomorrow, 08:30.</p></div></div></div>`;
      case 'fitband': return `<div class="demo demo--fitband" data-demo="fitband"><span class="demo__label">Fits you · one band per role</span><div class="demo__grid"></div>
        <div class="fb"><button type="button" class="fb__chip" aria-pressed="false">hide poor fits</button>
          <div class="fb__row"><span class="fb__band fb__band--now">✓ Apply now</span><b>Junior Software Engineer</b><em>new grads ok · remote worldwide</em></div>
          <div class="fb__row"><span class="fb__band fb__band--reloc">Relocate</span><b>Senior iOS Engineer</b><em>onsite abroad · they sponsor visas</em></div>
          <div class="fb__row fb__row--poor"><span class="fb__band fb__band--stretch">Stretch</span><b>Former Founder</b><em>6+ yrs needed · over-levelled</em></div>
          <div class="fb__row fb__row--poor"><span class="fb__band fb__band--skip">Skip</span><b>Full Stack Engineer</b><em>US-only · region-locked</em></div></div></div>`;
      case 'signal': return `<div class="demo demo--signal" data-demo="signal"><span class="demo__label">The signal · one machine</span><div class="demo__grid"></div>
        <div class="sig"><svg class="sig__path" viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true"><path d="M6 124 C 70 120, 90 40, 150 64 S 240 112, 294 18"/></svg><i class="sig__dot"></i>
          <span class="sig__st sig__st--1"><em>01</em>Attract</span><span class="sig__st sig__st--2"><em>02</em>Convert</span><span class="sig__st sig__st--3"><em>03</em>Retain</span></div></div>`;
    }
    return '';
  }

  /* ───────── render: chapters ───────── */
  function renderChapters() {
    const out = D.products.map((p, pi) => {
      const sys = p.system;
      const swatches = sys.colors.map((c) => `<div class="swatch" style="background:${c.hex};color:${luminance(c.hex) > .55 ? '#0b0e14' : '#fff'}" ${c.role ? `data-role="${c.role}"` : ''}><b>${esc(c.name)}</b><span>${c.hex}</span></div>`).join('');
      const typespec = `<div class="typespec"><div class="typespec__aa" style="font-family:${sys.displayFont}">Aa</div><div class="typespec__rows">
          <div class="typespec__row"><em>Display</em><b style="font-family:${sys.displayFont}">${esc(sys.display)}</b></div>
          <div class="typespec__row"><em>Interface</em><b>${esc(sys.ui)}</b></div>
          <div class="typespec__row is-mono"><em>Data</em><b>${esc(sys.mono)} · 0123 ASIN</b></div></div></div>`;
      const shots = p.scenes.map((s, i) => s.frame === 'pill'
        ? `<div class="shot ${i === 0 ? 'is-active' : ''}" data-i="${i}"><div class="pillframe"><span class="pillframe__hint">display edge · always on top</span><img src="${s.img}" alt="${esc(s.title)}" loading="lazy" decoding="async"><i class="pillframe__edge"></i><p class="pillframe__note"><b>80 × 168 px</b> — docked to the display edge, always on top. Click it and the dashboard opens; close the dashboard and it collapses back.</p></div></div>`
        : ['phone', 'page'].includes(frameOf(p, s)) ? `<div class="shot ${i === 0 ? 'is-active' : ''}" data-i="${i}">${stage(p, s, s.img, `${esc(p.name)} — ${esc(s.title)}`)}</div>`
        : `<div class="shot ${s.tall ? 'is-tall' : ''} ${s.fit === 'contain' ? 'is-contain' : ''} ${i === 0 ? 'is-active' : ''}" data-i="${i}"><img src="${s.img}" alt="${esc(p.name)} — ${esc(s.title)}" loading="lazy" decoding="async"></div>`).join('');
      const steps = p.scenes.map((s, i) => `<article class="step ${i === 0 ? 'is-active' : ''}" data-i="${i}">
          <figure class="step__shot ${s.frame === 'pill' ? 'is-pill' : ''} ${['phone', 'page'].includes(frameOf(p, s)) ? 'is-phone' : ''}"><img src="${s.img}" alt="" loading="lazy" decoding="async"></figure>
          <div class="step__n"><i></i>${pad(i + 1)} / ${pad(p.scenes.length)}</div>
          <h4>${esc(s.title)}</h4><p class="step__what">${esc(s.what)}</p>
          <ul class="step__design">${s.design.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></article>`).join('');
      const more = p.more ? `<div class="more rv"><p>Also in the product, not pictured here</p><ul>${p.more.map((m) => `<li class="chip">${esc(m)}</li>`).join('')}</ul></div>` : '';
      return `
      <section class="chapter" id="${p.id}" data-accent="${p.accent}" data-accent2="${p.accent2}" style="--ch-rgb:${p.accent};--ch2-rgb:${p.accent2}">
        <div class="chapter__tint" aria-hidden="true"></div>
        <div class="wrap">
          <header class="opener">
            <div class="opener__top rv">
              <div class="opener__index"><span class="n">${esc(p.index)} / ${pad(D.products.length)}</span><i class="line"></i><span class="eyebrow eyebrow--muted">${esc(p.period)}</span></div>
              <div class="facts"><span class="chip ${KIND(p).cls}"><i class="dot"></i>${KIND(p).long}</span><span class="chip ${p.concept ? 'chip--warn' : 'chip--ok'}"><i class="dot"></i>${esc(p.status)}</span><span class="chip">${esc(p.platform)}</span></div>
            </div>
            <div class="opener__titlewrap"><h2 class="opener__title ${p.name.length > 12 ? 'is-long' : ''}" data-split>${esc(p.name)}</h2>${p.alias ? `<span class="opener__alias">${esc(p.alias)}</span>` : ''}</div>
            <p class="opener__kicker rv"><b>${esc(p.name)}</b> — ${esc(p.kicker)}.</p>
            <div class="opener__cols">
              <div class="opener__col rv"><h3 class="h4"><span class="eyebrow">01</span> Why the name</h3><p>${esc(p.meaning)}</p></div>
              <div class="opener__col rv" style="--rd:90ms"><h3 class="h4"><span class="eyebrow">02</span> In plain words</h3><p>${esc(p.plain)}</p></div>
              <div class="opener__col rv" style="--rd:180ms"><h3 class="h4"><span class="eyebrow">03</span> The brief</h3><blockquote>${esc(p.brief)}</blockquote></div>
            </div>
            <ul class="facts rv">${p.facts.map((f) => `<li class="chip chip--ch">${esc(f)}</li>`).join('')}</ul>
          </header>
          <figure class="heroshot">${windowFrame(p.device === 'phone' ? stage(p, p.scenes.find((x) => x.img === p.heroShot) || {}, p.heroShot, `${esc(p.name)} — key screen`) : `<img src="${p.heroShot}" alt="${esc(p.name)} — key screen" loading="${pi === 0 ? 'eager' : 'lazy'}" decoding="async">`, `<b>${esc(p.name)}</b> — ${p.concept ? 'key board · design intent' : 'key screen'}`, 'window--hero', AR[p.id], !!p.concept)}</figure>

          <section class="system" aria-label="${esc(p.name)} design system">
            <div class="section__head rv"><span class="eyebrow">Design system</span><h3 class="h2">${esc(sys.name)}</h3></div>
            <div class="system__grid">
              <div class="panel rv"><div class="panel__head"><h4>Palette</h4><span>${sys.colors.length} tokens · semantics tagged</span></div><div class="swatches">${swatches}</div></div>
              <div class="panel rv" style="--rd:90ms"><div class="panel__head"><h4>Type</h4><span>three roles</span></div>${typespec}</div>
              <div class="panel rv" style="--rd:180ms"><div class="panel__head"><h4>Signature component</h4><span>live · CSS re-creation</span></div>${demo(p)}</div>
            </div>
            <ul class="system__notes">${sys.notes.map((n, i) => `<li class="rv" style="--rd:${i * 80}ms">${esc(n)}</li>`).join('')}</ul>
          </section>

          <section class="tour" aria-label="${esc(p.name)} — every section">
            <div class="section__head rv"><span class="eyebrow">${p.concept ? 'Every board' : 'Every section'}</span><h3 class="h2">${p.scenes.length} ${p.concept ? 'boards' : 'screens'}, one grammar.</h3><p class="lead">${p.concept ? 'Concept boards drawn in the Cue Modern system — design intent for screens still in build, not captures of a shipped product. ' : ''}Scroll — the window on the ${narrow() ? 'top' : 'left'} follows the notes.</p></div>
            <div class="tour__layout">
              <div class="tour__media">
                ${windowFrame(shots, `<b>${esc(p.name)}</b> — <span class="window__scene">${esc(p.scenes[0].title)}</span>`, '', AR[p.id], !!p.concept)}
                <div class="tour__dots" role="tablist" aria-label="Screens">${p.scenes.map((s, i) => `<button type="button" role="tab" class="${i === 0 ? 'is-active' : ''}" data-i="${i}" aria-label="${esc(s.title)}" title="${esc(s.title)}"></button>`).join('')}</div>
                <div class="tour__counter"><b>01</b> / ${pad(p.scenes.length)}</div>
              </div>
              <div class="steps">${steps}${more}</div>
            </div>
          </section>

          <section class="ledger" aria-label="${esc(p.name)} — motion and decisions">
            <div class="ledger__col rv"><span class="eyebrow">Motion ledger</span><h3 class="h3">What moves, and why</h3>
              <ul class="motionlist">${p.motion.map((m) => `<li><b>${esc(m.name)}</b><span>${esc(m.spec)}</span></li>`).join('')}</ul></div>
            <div class="ledger__col"><span class="eyebrow rv">Decisions</span><h3 class="h3 rv">What I rejected</h3>
              <div class="rejects">${p.rejected.map((r, i) => `<div class="reject rv" style="--rd:${(i % 3) * 70}ms"><div class="was"><em>Was</em><p>${esc(r.was)}</p></div><div class="arrow">→</div><div class="now"><em>Now</em><p>${esc(r.now)}</p></div><div class="why">${esc(r.why)}</div></div>`).join('')}</div></div>
          </section>
        </div>
      </section>`;
    }).join('');
    $('#chapters').innerHTML = out;
  }

  /* ───────── render: process + colophon ───────── */
  function renderProcess() {
    $('#processGrid').innerHTML = D.process.map((s, i) => `<div class="pstep rv" style="--rd:${(i % 3) * 80}ms"><div class="pstep__n">${esc(s.n)}</div><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>`).join('');
  }
  function renderColophon() {
    const o = D.owner;
    $('#who').innerHTML = `<b>${esc(o.name)}</b><span>${esc(o.role)}</span><span>${esc(o.location)}</span>
      <div class="colophon__links">${o.links.map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>`;
    $$('[data-year]').forEach((el) => { el.textContent = o.year; });
  }

  renderNav(); renderOrbit(); renderShelf(); renderMarquee(); renderChapters(); renderProcess(); renderColophon();

  /* ───────── shelf: a plain horizontal gallery ─────────
     Vertical scrolling is never hijacked here. The cards move only when asked: paddles, mouse drag, touch swipe,
     Shift + wheel (or a sideways trackpad gesture), or ← → while a card has focus. The counter, the progress line and
     the edge fades say where you are; the paddles disable at either end. */
  function initShelf() {
    const track = $('#shelfTrack'); if (!track) return;
    const prev = $('#shelfPrev'), next = $('#shelfNext'), count = $('#shelfCount'), bar = $('#shelfBar'), tip = $('#shelfTip');
    const n = D.products.length;
    const cards = () => $$('.card', track);
    const edge = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const maxLeft = () => Math.max(0, track.scrollWidth - track.clientWidth);
    // s = where the track would rest with this card leading (unclamped); the last cards share the clamped end.
    const geo = () => { const e = edge(); return cards().map((c) => ({ s: c.offsetLeft - e, w: c.offsetWidth })); };
    const restOf = (k) => Math.min(geo()[k].s, maxLeft());
    const leadIndex = () => { const x = track.scrollLeft + 2; let i = 0; geo().forEach((g, k) => { if (g.s <= x) i = k; }); return i; };
    const nearestIndex = () => { const x = track.scrollLeft, max = maxLeft(); let best = 0, d = Infinity; geo().forEach((g, k) => { const dd = Math.abs(Math.min(g.s, max) - x); if (dd < d) { d = dd; best = k; } }); return best; };
    const visibleRange = () => {                                       // first and last card fully inside the viewport
      const e = edge(), x0 = track.scrollLeft - 2, x1 = track.scrollLeft + track.clientWidth + 2; let a = -1, b = -1;
      geo().forEach((g, k) => { if (e + g.s >= x0 && e + g.s + g.w <= x1) { if (a < 0) a = k; b = k; } });
      if (a < 0) a = b = leadIndex(); return [a, b];
    };
    if (tip) tip.textContent = (fine ? 'Drag, use the arrows or Shift + scroll' : 'Swipe to browse') + ' · open a card for its chapter';

    let settle = 0;
    function goTo(i) {
      const k = Math.max(0, Math.min(n - 1, i)); if (!cards()[k]) return;
      track.classList.add('is-settling'); clearTimeout(settle);        // snap off while the smooth scroll runs, so it cannot fight it
      track.scrollTo({ left: restOf(k), behavior: reduce ? 'auto' : 'smooth' });
      settle = setTimeout(() => track.classList.remove('is-settling'), reduce ? 0 : 700);
      update();                                                         // instant scrolls are already there; smooth ones keep reporting via 'scroll'
    }
    function update() {
      const left = track.scrollLeft, max = maxLeft(), [a, b] = visibleRange();
      if (prev) prev.disabled = left <= 2;
      if (next) next.disabled = left >= max - 2;
      if (count) count.innerHTML = a === b ? `<b>${pad(a + 1)}</b> / ${pad(n)}` : `<b>${pad(a + 1)}–${pad(b + 1)}</b> / ${pad(n)}`;
      if (bar) { const w = Math.max(14, Math.min(100, Math.round(track.clientWidth / track.scrollWidth * 100))); bar.style.width = w + '%'; bar.style.transform = `translateX(${(max ? left / max : 0) * (100 - w) / w * 100}%)`; }
      track.style.setProperty('--fade-l', left > 8 ? '72px' : '0px');
      track.style.setProperty('--fade-r', left < max - 8 ? '72px' : '0px');
    }
    track.addEventListener('scroll', update, { passive: true });        // cheap (five cards), so no frame queue: the paddles must never be stale
    addEventListener('resize', update); addEventListener('load', update);
    track.addEventListener('scrollend', () => { clearTimeout(settle); track.classList.remove('is-settling'); });

    prev?.addEventListener('click', () => goTo(leadIndex() - 1));
    next?.addEventListener('click', () => goTo(leadIndex() + 1));

    // Sideways wheel (Shift + wheel, trackpad swipe) scrolls the gallery natively; Lenis is told to ignore just those
    // events, so a normal vertical wheel over the cards still scrolls the page as smoothly as everywhere else.
    track.addEventListener('wheel', (e) => { track.toggleAttribute('data-lenis-prevent-wheel', Math.abs(e.deltaX) > Math.abs(e.deltaY)); }, { passive: true });

    // Mouse drag. Touch is left to the browser (native momentum + snap). A drag of 6px or more swallows the click.
    let drag = null, moved = false;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' || e.button !== 0) return; drag = { x: e.clientX, left: track.scrollLeft, id: e.pointerId }; moved = false; });
    track.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!moved) { if (Math.abs(dx) < 6) return; moved = true; track.classList.add('is-dragging'); try { track.setPointerCapture(drag.id); } catch (_) { /* no capture, still fine */ } }
      track.scrollLeft = drag.left - dx;
    });
    const endDrag = () => { if (!drag) return; drag = null; if (moved) { track.classList.remove('is-dragging'); goTo(nearestIndex()); } };
    track.addEventListener('pointerup', endDrag); track.addEventListener('pointercancel', endDrag);
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener('dragstart', (e) => e.preventDefault());

    // ← → while a card has focus
    track.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const c = cards(), k = c.indexOf(document.activeElement);
      const to = Math.max(0, Math.min(n - 1, (k < 0 ? leadIndex() : k) + (e.key === 'ArrowRight' ? 1 : -1)));
      e.preventDefault(); goTo(to); c[to]?.focus({ preventScroll: true });
    });
    update();
  }
  initShelf();

  /* ───────── smooth scroll (Lenis) ───────── */
  let lenis = null;
  const useLenis = !reduce && fine && !narrow() && window.Lenis;
  if (useLenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    html.classList.add('lenis');
  }
  window.__lenis = lenis;
  function scrollTo(target, opts = {}) {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    const offset = opts.offset ?? -(parseInt(getComputedStyle(html).getPropertyValue('--nav-h')) + 24);
    if (lenis) lenis.scrollTo(el, { offset, duration: reduce ? 0 : 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else { const y = el.getBoundingClientRect().top + scrollY + offset; window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-go]');
    if (!a) return;
    e.preventDefault(); scrollTo(a.dataset.go);
    history.replaceState(null, '', a.dataset.go);
  });

  /* ───────── GSAP setup ───────── */
  const G = window.gsap;
  if (G) {
    G.registerPlugin(ScrollTrigger);
    if (window.SplitText) G.registerPlugin(SplitText);
    if (lenis) { lenis.on('scroll', ScrollTrigger.update); G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    ScrollTrigger.defaults({ scroller: window });
  }

  /* ───────── boot ───────── */
  const boot = $('#boot');
  function startHero() {
    $('#nav').classList.toggle('is-on', scrollY > 10);
    if (!G || reduce) { $$('.hero .rv').forEach((el) => el.classList.add('is-in')); return; }
    const tl = G.timeline({ defaults: { ease: 'expo.out' }, onComplete: startOrbit });
    tl.fromTo('.hero__title .ln > span', { yPercent: 112 }, { yPercent: 0, duration: 1.15, stagger: .09 }, 0)
      .fromTo('.hero__eyebrow', { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .8 }, .1)
      .fromTo(['.hero__sub', '.hero__actions', '.hero__meta'], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .9, stagger: .1 }, .45)
      .fromTo('.orbit', { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: 1.4 }, .2)
      .fromTo('.orbit__sat', { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .9, stagger: .08 }, .7)
      .fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: .8 }, 1.2);
  }
  let orbitStarted = false;
  function startOrbit() {
    if (orbitStarted || !G || reduce) return; orbitStarted = true;
    G.set('.orbit__sat', { clearProps: 'scale' });
    G.to('.orbit__track', { rotation: 360, duration: 110, ease: 'none', repeat: -1 });
    G.to('.orbit__sat', { rotation: -360, duration: 110, ease: 'none', repeat: -1 });
  }
  function endBoot(fast) {
    if (!boot || boot.dataset.done) return;
    boot.dataset.done = '1';
    sessionStorage.setItem('obs-booted', '1');
    const finish = () => { boot.remove(); document.body.classList.remove('is-booting'); startHero(); };
    if (fast || !G) { finish(); return; }
    G.to(boot, { opacity: 0, y: -24, duration: .55, ease: 'power3.inOut', onComplete: finish });
  }
  if (boot) {
    const seen = sessionStorage.getItem('obs-booted');
    if (reduce || seen || !G) endBoot(true);
    else {
      document.body.classList.add('is-booting');
      const word = $('.boot__word'); word.innerHTML = [...'OBSERVATORY'].map((c) => `<span>${c}</span>`).join('');
      const tl = G.timeline({ onComplete: () => endBoot(false) });
      tl.to('.boot__ring circle', { strokeDashoffset: 0, rotate: 90, duration: .9, ease: 'expo.out' }, 0)
        .to('.boot__word span', { opacity: 1, filter: 'blur(0px)', y: 0, duration: .5, stagger: .035, ease: 'power2.out' }, .25)
        .to({}, { duration: .25 });
      const skip = () => endBoot(false);
      boot.addEventListener('click', skip, { once: true });
      addEventListener('keydown', skip, { once: true });
    }
  } else startHero();

  /* ───────── reveals ───────── */
  const io = new IntersectionObserver((entries) => { entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((el) => io.observe(el));
  const demoIo = new IntersectionObserver((entries) => { entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); onDemoIn(en.target); demoIo.unobserve(en.target); } }); }, { threshold: .4 });
  $$('.demo').forEach((el) => demoIo.observe(el));

  /* ───────── demos ───────── */
  function onDemoIn(el) {
    const kind = el.dataset.demo;
    if (kind === 'kpi') {
      const v = $('.kpi__value', el); const target = +v.dataset.count;
      if (reduce || !G) { v.textContent = target.toLocaleString('en-US'); return; }
      const o = { n: 0 }; G.to(o, { n: target, duration: 1.4, ease: 'expo.out', onUpdate: () => { v.textContent = Math.round(o.n).toLocaleString('en-US'); } });
    }
    if (kind === 'overlay') {
      const t = $('.ovd__text', el); const full = t.dataset.text; const caret = $('.ovd__caret', el);
      if (reduce) { t.textContent = full; caret.style.display = 'none'; }
      else {
        let i = 0, timer = 0;
        const step = () => { i = Math.min(full.length, i + (Math.random() < .3 ? 1 : 2)); t.textContent = full.slice(0, i); if (i < full.length) timer = setTimeout(step, 28 + Math.random() * 40); else timer = setTimeout(() => { i = 0; t.textContent = ''; timer = setTimeout(step, 900); }, 3200); };
        timer = setTimeout(step, 600);
      }
    }
    if (kind === 'iris') {
      const v = $('.iris__pct', el); const target = +v.dataset.count;
      el.classList.add('is-drawn');
      if (reduce || !G) { v.textContent = target + '%'; }
      else { const o = { n: 0 }; G.to(o, { n: target, duration: 1.4, ease: 'expo.out', onUpdate: () => { v.textContent = Math.round(o.n) + '%'; } }); }
    }
    if (!reduce) {
      const pill = $('.demo__pill', el); const seg = $('.pulse__seg', el);
      const cycle = (ctrl, attr) => { if (!ctrl) return; let i = 0; setInterval(() => { i = (i + 1) % 3; ctrl.dataset.on = i; $$('span', ctrl).forEach((s, k) => s.classList.toggle('is-on', k === i)); }, 2600); };
      cycle(pill); cycle(seg);
    }
  }
  $$('.demo--floater').forEach((el) => {
    const dot = $('.floater__dot', el);
    $$('.demo__states button', el).forEach((b) => b.addEventListener('click', () => {
      $$('.demo__states button', el).forEach((x) => x.classList.toggle('is-on', x === b));
      dot.classList.toggle('is-amber', b.dataset.state !== 'ok');
      dot.style.background = b.dataset.state === 'dry' ? 'rgb(var(--amber-rgb))' : '';
    }));
  });
  // Glassbox feed: Approve releases the gate (the pending step becomes a done step, the pill turns to "working"),
  // Reject shows the rejection; either way the gate comes back a few seconds later so the demo can be tried again.
  $$('.demo--feed').forEach((el) => {
    const pill = $('.feed__pill', el), pillText = $('.feed__pilltext', el), done = $('.feed__done p', el); let timer = 0;
    const reset = () => { el.classList.remove('is-approved', 'is-rejected'); pill.className = 'feed__pill is-wait'; pillText.textContent = 'waiting for you'; };
    const settle = (cls, pillCls, label, line) => {
      clearTimeout(timer); el.classList.remove('is-approved', 'is-rejected'); el.classList.add(cls);
      pill.className = 'feed__pill ' + pillCls; pillText.textContent = label; done.innerHTML = line;
      timer = setTimeout(reset, 4200);
    };
    $('.feed__approve', el)?.addEventListener('click', () => settle('is-approved', 'is-run', 'working', '<b class="feed__you">You</b> approved this step.'));
    $('.feed__reject', el)?.addEventListener('click', () => settle('is-rejected', 'is-run', 'working', '<b class="feed__you">You</b> said: “use the direct URL instead of the pager.” The agent adapts.'));
  });

  // I'm Okay check-in: one tap turns the pending card into the all-clear card; it comes back so it can be tried again.
  $$('.demo--checkin').forEach((el) => {
    let timer = 0;
    $('.ci__btn', el)?.addEventListener('click', () => { clearTimeout(timer); el.classList.add('is-done'); timer = setTimeout(() => el.classList.remove('is-done'), 4200); });
  });

  // YC Hiring Radar: the chip dims the roles that cannot hire Jay, exactly like the real filter.
  $$('.demo--fitband').forEach((el) => {
    const b = $('.fb__chip', el);
    b?.addEventListener('click', () => { const on = !el.classList.contains('is-hide'); el.classList.toggle('is-hide', on); b.setAttribute('aria-pressed', String(on)); });
  });

  /* ───────── spotlight on glass cards ───────── */
  if (fine) {
    let raf = 0;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.card'); if (!card) return;
      if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const r = card.getBoundingClientRect(); card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); });
    }, { passive: true });
  }

  /* ───────── tours (sticky media + steps) ───────── */
  $$('.tour').forEach((tour) => {
    const shots = $$('.shot', tour), steps = $$('.step', tour), dots = $$('.tour__dots button', tour);
    const counter = $('.tour__counter b', tour), sceneTitle = $('.window__scene', tour);
    const chapter = tour.closest('.chapter'); const product = D.products.find((p) => p.id === chapter.id);
    let active = 0;
    const activate = (i) => {
      if (i === active && shots[i].classList.contains('is-active')) return;
      active = i;
      shots.forEach((s, k) => s.classList.toggle('is-active', k === i));
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', k === i); });
      if (counter) counter.textContent = pad(i + 1);
      if (sceneTitle) sceneTitle.textContent = product.scenes[i].title;
    };
    dots.forEach((d) => d.addEventListener('click', () => scrollTo(steps[+d.dataset.i], { offset: -innerHeight * .25 })));
    if (narrow()) { shots.forEach((s) => s.classList.add('is-active')); steps.forEach((s) => s.classList.add('is-active')); return; }
    if (G) steps.forEach((step, i) => ScrollTrigger.create({ trigger: step, start: 'top 55%', end: 'bottom 45%', onEnter: () => activate(i), onEnterBack: () => activate(i) }));
    else { const o = new IntersectionObserver((es) => es.forEach((en) => en.isIntersecting && activate(+en.target.dataset.i)), { rootMargin: '-45% 0px -45% 0px' }); steps.forEach((s) => o.observe(s)); }
  });

  /* ───────── chapter accent + nav active + aurora tint ───────── */
  const root = document.documentElement;
  const base = { a: '159 184 255', b: '110 231 240' };
  function setAccent(a, b, id) {
    root.style.setProperty('--ch-rgb', a); root.style.setProperty('--ch2-rgb', b);
    if (window.AURORA) AURORA.setColors(a, b);
    $$('.nav__link').forEach((l) => l.classList.toggle('is-active', l.dataset.id === id));
    keepActiveInView();
  }
  // With twelve chapters the link row can scroll inside the pill: fade the edge that has more, and keep the active
  // chapter's link in view (horizontal scroll of the row only — the page itself never moves).
  const links = $('.nav__links');
  function navEdges() { if (!links) return; const max = links.scrollWidth - links.clientWidth; links.classList.toggle('has-more-l', links.scrollLeft > 4); links.classList.toggle('has-more-r', links.scrollLeft < max - 4); }
  function keepActiveInView() {
    if (!links) return; const a = $('.nav__link.is-active', links); if (!a) return navEdges();
    const l = a.offsetLeft, r = l + a.offsetWidth;
    if (l < links.scrollLeft + 24) links.scrollTo({ left: Math.max(0, l - 24), behavior: reduce ? 'auto' : 'smooth' });
    else if (r > links.scrollLeft + links.clientWidth - 24) links.scrollTo({ left: r - links.clientWidth + 24, behavior: reduce ? 'auto' : 'smooth' });
    navEdges();
  }
  links?.addEventListener('scroll', navEdges, { passive: true }); addEventListener('resize', navEdges); navEdges();
  if (G) {
    $$('.chapter').forEach((ch) => ScrollTrigger.create({ trigger: ch, start: 'top 55%', end: 'bottom 55%',
      onEnter: () => setAccent(ch.dataset.accent, ch.dataset.accent2, ch.id), onEnterBack: () => setAccent(ch.dataset.accent, ch.dataset.accent2, ch.id),
      onLeaveBack: () => { if (ch === $('.chapter')) setAccent(base.a, base.b, null); } }));
    ScrollTrigger.create({ trigger: '#process', start: 'top 55%', end: 'bottom 55%', onEnter: () => setAccent(base.a, base.b, 'process'), onEnterBack: () => setAccent(base.a, base.b, 'process') });
    ScrollTrigger.create({ trigger: '#top', start: 'bottom 85%', onEnter: () => $('#nav').classList.add('is-on'), onLeaveBack: () => $('#nav').classList.remove('is-on') });
    G.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: .3 } });
  } else $('#nav').classList.add('is-on');

  /* ───────── scroll choreography (motion allowed only) ───────── */
  if (G && !reduce) {
    // hero parallax out
    G.to('.hero__copy', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 40%', scrub: true } });
    G.to('.orbit', { y: -40, scale: .92, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 30%', scrub: true } });
    G.to('.scroll-cue', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '25% top', scrub: true } });
    // orbit rotation starts when the intro has finished (startOrbit)

    G.to('.scroll-cue i', { scaleY: 0, transformOrigin: 'bottom', duration: 1.4, ease: 'power2.inOut', repeat: -1, yoyo: true });

    // marquee
    const mq = $('#marquee'); const mqTween = G.to(mq, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 });
    mq.addEventListener('pointerenter', () => mqTween.pause()); mq.addEventListener('pointerleave', () => mqTween.resume());

    // chapter titles — split chars
    $$('[data-split]').forEach((el) => {
      let targets = null;
      try { const s = new SplitText(el, { type: 'chars', charsClass: 'ch' }); targets = s.chars; } catch (e) { targets = [el]; }
      G.from(targets, { yPercent: 70, opacity: 0, duration: 1, ease: 'expo.out', stagger: .035, scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
    });
    // hero shots — one clean rise, then the transform is cleared so the raster stays crisp
    $$('.heroshot .window').forEach((w) => {
      G.fromTo(w, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: w, start: 'top 88%', once: true } });
    });
    // section tint parallax
    $$('.chapter__tint').forEach((t) => G.to(t, { y: 160, ease: 'none', scrollTrigger: { trigger: t.parentElement, start: 'top bottom', end: 'top top', scrub: true } }));
  }

  /* ───────── lightbox ───────── */
  const lb = $('#lightbox'); const lbImg = $('#lbImg img'); let lbList = [], lbI = 0;
  function lbShow(i) {
    lbI = (i + lbList.length) % lbList.length; const s = lbList[lbI];
    lbImg.src = s.img; lbImg.alt = s.title; $('#lbImg').classList.toggle('is-pill', s.frame === 'pill');
    $('#lbTitle').textContent = (s.concept ? 'Concept · ' : '') + s.title; $('#lbWhat').textContent = s.what || ''; $('#lbCount').textContent = `${pad(lbI + 1)} / ${pad(lbList.length)}`;
  }
  function lbOpen(productId, index) {
    const p = D.products.find((x) => x.id === productId); if (!p || !lb) return;
    lbList = p.scenes; lbShow(index); if (!lb.open) lb.showModal();
    if (lenis) lenis.stop();
  }
  lb?.addEventListener('close', () => { if (lenis) lenis.start(); });
  $('#lbClose')?.addEventListener('click', () => lb.close());
  $('#lbPrev')?.addEventListener('click', () => lbShow(lbI - 1));
  $('#lbNext')?.addEventListener('click', () => lbShow(lbI + 1));
  lb?.addEventListener('click', (e) => { if (e.target === lb || e.target === $('#lbImg')) lb.close(); });
  lb?.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') lbShow(lbI + 1); if (e.key === 'ArrowLeft') lbShow(lbI - 1); });
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.tour .shot.is-active img, .tour .step__shot img, .heroshot .window__body img'); if (!img) return;
    const chapter = img.closest('.chapter'); if (!chapter) return;
    const shot = img.closest('.shot, .step'); let i = shot ? +shot.dataset.i : -1;
    const p = D.products.find((x) => x.id === chapter.id);
    if (i < 0) i = Math.max(0, p.scenes.findIndex((s) => s.img === p.heroShot));
    lbOpen(chapter.id, i);
  });

  /* ───────── keyboard ───────── */
  const dlg = $('#shortcuts');
  const openDlg = () => { if (dlg && !dlg.open) dlg.showModal(); };
  $('#kbdBtn')?.addEventListener('click', openDlg);
  $('#dlgClose')?.addEventListener('click', () => dlg.close());
  dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  const ids = ['#top', ...D.products.map((p) => '#' + p.id), '#process', '#about'];
  const current = () => { const y = scrollY + innerHeight * .4; let idx = 0; ids.forEach((id, i) => { const el = $(id); if (el && el.offsetTop <= y) idx = i; }); return idx; };
  addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, [contenteditable]')) return;
    if (lb?.open) return;
    if (e.key === '?') { e.preventDefault(); dlg?.open ? dlg.close() : openDlg(); return; }
    if (dlg?.open) return;
    if (/^[1-9]$/.test(e.key) && D.products[+e.key - 1]) { scrollTo('#' + D.products[+e.key - 1].id); return; }
    if (e.key === 'j' || e.key === 'J') { scrollTo(ids[Math.min(ids.length - 1, current() + 1)]); }
    if (e.key === 'k' || e.key === 'K') { scrollTo(ids[Math.max(0, current() - 1)]); }
    if (e.key === 't' || e.key === 'T') { scrollTo('#top', { offset: 0 }); }
  });

  // pinned sections change the positions of everything below them: sort, then refresh once fonts and images have sizes
  if (G) { ScrollTrigger.sort(); ScrollTrigger.refresh(); }
  addEventListener('load', () => { if (G) { ScrollTrigger.sort(); ScrollTrigger.refresh(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (G) ScrollTrigger.refresh(); });
})();

