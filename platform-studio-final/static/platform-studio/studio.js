/* Platform Studio landing page. Plain JavaScript, no libraries.
   PSStudio.mount(element, { name, base }) */
(function () {
  // Writes HTML and sets the inline positions from script, so a strict Content Security Policy (style-src 'self') allows it
  const put = el => ({ set html(h) { el.innerHTML = h; el.querySelectorAll('[data-css]').forEach(e => { e.style.cssText = e.dataset.css; e.removeAttribute('data-css'); }); } });
  const K = 1792 / 880, X = (v, o) => o + v / K;
  const ARW = '<svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9h14M10.5 3.5 16 9l-5.5 5.5"/></svg>';
  const LENS = '<svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12.500 12.500 16 16"/></svg>';
  const PLUS = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10 3v14M3 10h14"/></svg>';
  // icons on a 48 x 48 grid
  const IC = {
    wallet: '<path d="M7 15h31a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H11a5 5 0 0 1-5-5V13a4 4 0 0 1 3-4l23-5v11"/><path d="M42 24h-8a4 4 0 0 0 0 8h8"/>',
    card: '<rect x="4" y="10" width="40" height="28" rx="4"/><path d="M4 19h40M11 30h10"/>',
    person: '<circle cx="24" cy="15" r="9"/><path d="M7 43c0-10 7-15 17-15s17 5 17 15"/>',
    token: '<path d="M24 4 41 14v20L24 44 7 34V14z"/><path d="M24 17a5 5 0 0 1 2 9.500V32h-4v-5.500A5 5 0 0 1 24 17z"/>',
    refund: '<path d="M8 25a16 16 0 1 0 5-12"/><path d="M13 4v10h10"/><path d="M24 17v16M19 28l5 5 5-5"/>',
    link: '<path d="M20 28a8 8 0 0 0 12 1l7-7A8 8 0 0 0 28 11l-3 3"/><path d="M28 20a8 8 0 0 0-12-1l-7 7a8 8 0 0 0 11 11l3-3"/>',
    repeat: '<path d="M8 22a16 16 0 0 1 28-9l4 4M40 7v10H30M40 26a16 16 0 0 1-28 9l-4-4M8 41V31h10"/>',
    shield: '<path d="M24 4 41 10v13c0 11-7 18-17 21C14 41 7 34 7 23V10z"/><path d="m16 24 6 6 11-12"/>'
  };
  const SYS = '<path d="M8 8h13v13H8zM27 27h13v13H27zM21 14.500h12.500V27M14.500 21v12.500H27"/>';
  // [icon, centre x, centre y, size, skew, squeeze] of the three displays on the left wall
  const PANELS = [['wallet', 232, 362, 90, 9, .9], ['card', 368, 368, 80, 8.5, .9], ['person', 484, 374, 70, 8, .9]];
  // four small product scenes, each drawn on a 100 x 130 grid: [centre x, centre y, scale, drawing]
  const SCENES = [
    // pay with the wallet on a phone
    [687, 385, 1, '<rect x="24" y="6" width="54" height="104" rx="10"/><path d="M44 14h14"/><rect class="f" x="32" y="30" width="38" height="25" rx="4"/><path class="k" d="M32 38h38"/><circle class="g" cx="51" cy="80" r="13"/><path class="kg" d="m45 80 4.500 4.500 8-9"/><path d="M87 42c5 8 5 18 0 26M95 35c8 13 8 27 0 40"/>'],
    // a card becomes a secure token
    [850, 412, .98, '<rect class="f" x="19" y="6" width="62" height="40" rx="5"/><path class="k" d="M19 18h62"/><path class="k" d="M27 34h16"/><path class="d" d="M50 53v13"/><path d="m44 62 6 6 6-6"/><path d="M50 74 75 87v26L50 126 25 113V87z"/><path class="g" d="M50 90a7 7 0 0 1 3 13.300V111h-6v-7.700A7 7 0 0 1 50 90z"/>'],
    // money goes back
    [1028, 412, .98, '<path class="f" d="M24 6h44v72l-7.300-6-7.300 6-7.400-6-7.300 6-7.300-6-7.400 6z"/><path class="k" d="M33 21h26M33 34h26M33 47h15"/><path d="M83 84a25 25 0 1 1-10-20"/><path d="M76 50v15H61"/><circle class="b" cx="59" cy="84" r="15"/><path class="kb" d="M65 78.500a7.500 7.500 0 1 0 0 11M59 73v3.500M59 91.500V95"/>'],
    // the same payment, every month
    [1194, 374, .98, '<rect x="14" y="18" width="72" height="68" rx="7"/><path class="f" d="M14 38V25a7 7 0 0 1 7-7h58a7 7 0 0 1 7 7v13z"/><path d="M32 9v16M68 9v16"/><path class="t" d="M29 51h.1M43 51h.1M57 51h.1M71 51h.1M29 63h.1M57 63h.1M71 63h.1M29 75h.1M43 75h.1M57 75h.1"/><circle class="b" cx="43" cy="63" r="7"/><path d="M35 104a16 16 0 0 1 28-6M65 108a16 16 0 0 1-28 6"/><path d="M64 88v11H53M36 124v-11h11"/>']
  ];
  // the board in the Systems room: a general picture of a payment platform. No names, so it never goes out of date
  const NODES = [ // [x, y, shape]
    [312, 344, 'phone'], [312, 436, 'web'], [420, 390, 'door'],
    [556, 334, 'cube'], [556, 446, 'cube'], [690, 334, 'cube'], [690, 446, 'cube'],
    [826, 334, 'db'], [826, 446, 'queue'],
    [986, 390, 'hub'], [1120, 330, 'bank'], [1120, 390, 'globe'], [1120, 450, 'bank']
  ];
  const WIRES = [
    'M338 344h22q12 0 12 12v22q0 12 12 12h8', 'M338 436h22q12 0 12-12v-22q0-12 12-12h8',
    'M448 390h28q12 0 12-12v-32q0-12 12-12h28', 'M448 390h28q12 0 12 12v32q0 12 12 12h28',
    'M584 334h78', 'M584 446h78', 'M690 362v56', 'M556 362v56',
    'M718 334h80', 'M718 446h80',
    'M854 334h36q12 0 12 12v32q0 12 12 12h44', 'M854 446h36q12 0 12-12v-32q0-12 12-12h44',
    'M1014 390h78', 'M1014 390h24q10 0 10-10v-40q0-10 10-10h34', 'M1014 390h24q10 0 10 10v40q0 10 10 10h34'
  ];
  const SHAPE = {
    phone: '<rect x="-11" y="-19" width="22" height="38" rx="5"/><path d="M-3 13h6"/>',
    web: '<rect x="-21" y="-16" width="42" height="32" rx="4"/><path d="M-21-6h42"/>',
    door: '<rect class="p" x="-25" y="-25" width="50" height="50" rx="9"/><path d="M-6-11l-9 11 9 11M6-11l9 11-9 11"/>',
    cube: '<rect class="p" x="-25" y="-25" width="50" height="50" rx="9"/><path d="M0-14 13-7V7L0 14-13 7V-7zM-13-7 0 0 13-7M0 0v14"/>',
    db: '<path class="q" d="M-20-17v34c0 5 9 9 20 9s20-4 20-9v-34"/><ellipse class="q" cx="0" cy="-17" rx="20" ry="8"/><path d="M-20 0c0 5 9 9 20 9S20 5 20 0"/>',
    queue: '<rect class="q" x="-27" y="-17" width="54" height="34" rx="6"/><path d="M-13-8v16M0-8v16M13-8v16"/>',
    hub: '<circle class="p" r="27"/><path d="M-13-5h23M4-11l6 6-6 6M13 6h-23M-4 0l-6 6 6 6"/>',
    bank: '<path class="q" d="M-19-5 0-17 19-5zM-13-2V12M0-2V12M13-2V12M-19 15h38"/>',
    globe: '<circle class="q" r="18"/><path d="M-18 0h36M0-18c-10 10-10 26 0 36M0-18c10 10 10 26 0 36"/>'
  };
  const ROOMS = {
    tour: { t: 'The Tour', s: 'Follow one payment', b: 'Start the tour', box: [904, 61, 694, 438], sign: [956, 370, 41], plate: [955, 438, 183, 40], deep: '#4b0f1c' },
    products: { t: 'Products', s: 'What we offer', b: 'See products', box: [77, 521, 806, 415], sign: [129, 805, 44], plate: [128, 877, 184, 42], deep: '#7d3606', paper: '#fdf7ee' },
    systems: { t: 'Systems', s: 'How it’s built', b: 'See systems', box: [904, 521, 694, 415], sign: [956, 805, 44], plate: [955, 877, 197, 42], deep: '#0b3a30', paper: '#f4f8f3' }
  };
  // the four rooms are drawn in their own units, then placed on the two floors of the building picture: [left, top, size]
  const FLOOR = { up: [184.3, 29.7, .7984], down: [184.3, 40.7, .7984] }, floorOf = k => FLOOR[k === 'tour' ? 'up' : 'down'];
  const ORDER = ['products', 'systems', 'tour'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const px = a => `left:${a[0]}px;top:${a[1]}px;width:${a[2]}px;height:${a[3]}px`;

  function mount(root, o) {
    o = Object.assign({ name: '', base: '' }, o);
    const D = window.PSStudioData, B = o.base, I = B + 'img/', calm = matchMedia('(prefers-reduced-motion: reduce)');
    const hello = o.name ? 'Welcome, ' + o.name : 'Welcome', href = k => '#' + k;
    let first = true; try { first = !localStorage.getItem('pss-seen'); localStorage.setItem('pss-seen', '1'); } catch (e) {}
    root.classList.add('pss');
    const floor = (f, h) => `<div class="pss-floor" data-css="transform:translate(${FLOOR[f][0]}px,${FLOOR[f][1]}px) scale(${FLOOR[f][2]})">${h}</div>`;
    const lower = `<svg class="pss-ic" data-css="left:0;top:0" width="1792" height="1008" viewBox="0 0 1792 1008" aria-hidden="true">${PANELS.map((p, i) => `<g data-css="--i:${i}" transform="translate(${X(p[1], 40)} ${X(p[2], 484)}) skewY(${p[4]}) scale(${p[3] / K / 48 * p[5]} ${p[3] / K / 48}) translate(-24 -24)">${IC[p[0]]}</g>`).join('')}</svg>
   <svg class="pss-sc" data-css="left:0;top:0" width="1792" height="1008" viewBox="0 0 1792 1008" aria-hidden="true">${SCENES.map((p, i) => `<g data-css="--i:${i + 3}" transform="translate(${X(p[0], 40)} ${X(p[1], 484)}) scale(${p[2] / K}) translate(-50 -65)">${p[3]}</g>`).join('')}</svg>
   <svg class="pss-board" data-css="left:0;top:0" width="1792" height="1008" viewBox="0 0 1792 1008" aria-hidden="true"><g transform="translate(864 484) scale(${1 / K})"><g class="grid">${Array.from({ length: 24 }, (_, i) => `<path d="M${290 + i * 40} 286v218"/>`).join('')}${[1, 2, 3, 4, 5].map(i => `<path d="M268 ${286 + i * 38}h976"/>`).join('')}</g><rect class="zone" x="500" y="294" width="384" height="192" rx="14"/><rect class="zone z2" x="770" y="302" width="106" height="176" rx="10"/><g class="wires">${WIRES.map(d => `<path d="${d}"/>`).join('')}</g><g class="run">${WIRES.map((d, i) => `<path pathLength="100" data-css="--i:${[0, 0, 1, 1, 2, 2, 2.6, 1.8, 3, 3, 4, 4, 5, 5, 5][i]}" d="${d}"/>`).join('')}</g><g class="nodes">${NODES.map(n => `<g transform="translate(${n[0]} ${n[1]})">${SHAPE[n[2]]}</g>`).join('')}</g><path class="more" d="M1172 330h42M1172 390h28M1172 450h36"/></g></svg>
   <img alt="" src="${I}people.webp" data-css="${px([296.13, 659.05, 590.29, 320.19])}">
   <img alt="" src="${I}team.webp" data-css="${px([1045.54, 705.70, 351.62, 27.01])}">
   ${['products', 'systems'].map(k => `<div class="pss-dim" data-k="${k}" data-css="${px(ROOMS[k].box)}"></div>`).join('')}
   ${['products', 'systems'].map(k => { const r = ROOMS[k], [x, y] = r.box; return `<a class="pss-room" data-k="${k}" href="${esc(href(k))}" aria-label="${r.t}. ${r.s}. ${r.b}" data-css="${px(r.box)}"><span class="pss-sign" aria-hidden="true" data-css="left:${r.sign[0] - x}px;top:${r.sign[1] - y}px"><b data-css="font-size:${r.sign[2]}px">${r.t}</b><span>${r.s}</span></span><span class="pss-plate" aria-hidden="true" data-css="${px([r.plate[0] - x, r.plate[1] - y, r.plate[2], r.plate[3]])}">${r.b}${ARW}</span></a>`; }).join('')}`;
    const upper = `<div class="pss-film" data-css="${px([X(378, 864), X(301, 24), 877 / K, 418 / K])}"><img alt="" src="${I}cinema.webp"></div>
   <img alt="" src="${I}heads.webp" data-css="${px([1045.54, 330.51, 435.60, 49.11])}">
   ${['tour'].map(k => `<div class="pss-dim" data-k="${k}" data-css="${px(ROOMS[k].box)}"></div>`).join('')}
   <div class="pss-w pss-w1" aria-hidden="true">${esc(hello)}</div><div class="pss-w pss-w2" aria-hidden="true">Choose a room to begin</div>
   ${['tour'].map(k => { const r = ROOMS[k], [x, y] = r.box; return `<a class="pss-room" data-k="${k}" href="${esc(href(k))}" aria-label="${r.t}. ${r.s}. ${r.b}" data-css="${px(r.box)}"><span class="pss-sign" aria-hidden="true" data-css="left:${r.sign[0] - x}px;top:${r.sign[1] - y}px"><b data-css="font-size:${r.sign[2]}px">${r.t}</b><span>${r.s}</span></span><span class="pss-plate" aria-hidden="true" data-css="${px([r.plate[0] - x, r.plate[1] - y, r.plate[2], r.plate[3]])}">${r.b}${ARW}</span></a>`; }).join('')}`;
    put(root).html = `
<main class="pss-home">
 <h1 class="pss-sr">Platform Studio. ${esc(hello)}. Choose a room to begin.</h1>
 <div class="pss-hall">
  <button class="pss-find" type="button">${LENS}Find anything</button>
  <div class="pss-stage">
   <img class="pss-bg" alt="" src="${I}building-2200.webp" srcset="${I}building-2200.webp 2200w, ${I}building-3840.webp 3840w" sizes="136vw">
   ${floor('down', lower)}
   ${floor('up', upper)}
   ${ORDER.map(k => { const b = ROOMS[k].box, [x, y, s] = floorOf(k); return `<div class="pss-lit" data-k="${k}" data-css="${px([x + b[0] * s, y + b[1] * s, b[2] * s, b[3] * s])}"></div>`; }).join('')}
  </div>
  <div class="pss-cover"></div>
 </div>
 <div class="pss-list"><header><button class="pss-find" type="button">${LENS}Find anything</button></header>
  <div class="pss-wall" aria-hidden="true"><p>${esc(hello)}</p><p>Choose a room to begin</p></div>
  ${ORDER.map(k => `<a class="pss-card" data-k="${k}" href="${esc(href(k))}"><img alt="" loading="lazy" src="${I}room-${k}.webp"><div><b>${ROOMS[k].t}</b><span>${ROOMS[k].s}</span><em>${ROOMS[k].b}${ARW}</em></div></a>`).join('')}
 </div>
</main>
<main class="pss-in" hidden></main>
<main class="pss-tour" aria-label="The Tour" hidden></main>
<dialog class="pss-dlg" aria-label="Find anything"><div class="pss-sf">${LENS}<input type="search" aria-label="Find a product or a system" placeholder="Find a product or a system" autocomplete="off"><button type="button">Close</button></div><div class="pss-res" aria-live="polite"></div></dialog>`;
    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    const home = $('.pss-home'), hall = $('.pss-hall'), stage = $('.pss-stage'), inn = $('.pss-in'), dlg = $('.pss-dlg'), cover = $('.pss-cover'), film = $('.pss-film');
    const tour = $('.pss-tour'); let k = 1, ox = 0, oy = 0, busy = false, view = '', video, last, trip;

    // fit the picture to any window
    function fit() {
      const w = root.clientWidth, h = root.clientHeight; if (!w || !h) return;
      const narrow = w < 720 || w / h < 1.2; root.classList.toggle('pss-narrow', narrow); if (narrow) return;
      k = Math.min(Math.max(Math.min(w / 1690, h / 826), w / 1792), h / 750); const see = h / k; ox = w / 2 - (871 + 25 * Math.min(1, Math.max(0, (w / k - 1690) / 102))) * k; oy = h / 2 - (434 + (see - 826) * (see > 826 ? .2 : .12)) * k;
      stage.style.transform = `translate(${ox}px,${oy}px) scale(${k})`;
      const f = hall.querySelector('.pss-find'), size = Math.max(15, Math.min(20, 19 * k)); f.style.fontSize = size + 'px'; f.style.height = Math.max(36, Math.min(48, 46 * k)) + 'px'; f.style.right = '16px'; f.style.top = '14px';
    }
    const ro = new ResizeObserver(fit); ro.observe(root); fit();

    // lights
    const dims = $$('.pss-dim'), lits = $$('.pss-lit');
    function hot(id) {
      if (busy) return; stage.dataset.hot = id || '';
      dims.forEach(d => { d.style.opacity = id && d.dataset.k !== id ? .42 : 0; }); lits.forEach(d => { d.style.opacity = d.dataset.k === id ? .62 : 0; });
      if (id === 'tour') play(); else if (video) video.pause();
    }
    function play() {
      if (!video) { video = document.createElement('video'); video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'auto'; video.src = I + 'cinema.mp4'; video.setAttribute('aria-hidden', 'true'); video.style.opacity = 0; video.addEventListener('playing', () => { video.style.opacity = 1; }); film.appendChild(video); }
      const p = video.play(); if (p) p.catch(() => {});
    }
    if (first && !calm.matches) { dims.forEach(d => { d.style.transition = 'none'; d.style.opacity = .74; }); ['products', 'systems', 'tour'].forEach((id, i) => setTimeout(() => { const d = dims.find(q => q.dataset.k === id); d.style.transition = 'opacity .7s ease'; if (!stage.dataset.hot) d.style.opacity = 0; if (i === 2) setTimeout(() => dims.forEach(q => { q.style.transition = ''; if (!stage.dataset.hot) q.style.opacity = 0; }), 750); }, 450 + i * 420)); }
    $$('.pss-room').forEach(a => {
      a.addEventListener('pointerenter', () => hot(a.dataset.k)); a.addEventListener('pointerleave', () => hot('')); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) hot(a.dataset.k); }); a.addEventListener('blur', () => hot(''));
      a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); enter(a.dataset.k); });
    });
    $$('.pss-card').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(a.dataset.k); }));
    const go = id => { last = id; location.hash = id; };
    // the chosen room grows to fill the window
    function enter(id) {
      if (busy) return; if (calm.matches) return go(id);
      busy = true; const [x, y, w, h] = id === 'tour' ? [X(378, 864), X(301, 24), 877 / K, 400 / K] : ROOMS[id].box, W = root.clientWidth, H = root.clientHeight, [fx, fy, fs] = floorOf(id), s = Math.max(W / w, H / h) * 1.03 / fs;
      cover.style.background = id === 'tour' ? '#01030b' : ROOMS[id].deep; stage.style.transition = 'transform .56s cubic-bezier(.6,.02,.3,1)'; stage.style.transform = `translate(${W / 2 - (fx + (x + w / 2) * fs) * s}px,${H / 2 - (fy + (y + h / 2) * fs) * s}px) scale(${s})`; cover.style.opacity = 1; hall.querySelector('.pss-find').style.visibility = 'hidden';
      setTimeout(() => { go(id); setTimeout(reset, id === 'tour' ? 760 : 60); }, 570);
    }
    function reset() { if (!busy) return; busy = false; stage.style.transition = ''; cover.style.transition = 'none'; cover.style.opacity = 0; hall.querySelector('.pss-find').style.visibility = ''; fit(); hot(''); setTimeout(() => { cover.style.transition = ''; }, 50); }
    const shown = e => { if (e.persisted) reset(); }; addEventListener('pageshow', shown);

    // inside Products and Systems
    function inside(id, item) {
      const r = ROOMS[id], list = D[id];
      if (view !== id) {
        inn.style.cssText = `--deep:${r.deep};--paper:${r.paper};--img:url("${new URL(I + 'room-' + id + '.webp', document.baseURI).href}")`;
        put(inn).html = `<div class="pss-top"><div class="pss-bar"><a class="pss-back" href="#"><svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 9H2M7.500 3.500 2 9l5.500 5.500"/></svg>Studio</a><button class="pss-find" type="button">${LENS}Find anything</button></div><div class="pss-tt"><h1 tabindex="-1">${r.t}</h1><p>${r.s}</p></div></div>
<div class="pss-body"><div class="pss-flt"><label><span class="pss-sr">Filter ${r.t.toLowerCase()}</span><input type="search" placeholder="Filter ${r.t.toLowerCase()}" autocomplete="off"></label><p role="status"></p></div><ul class="pss-rows">${list.map(p => `<li data-id="${p.id}"><details><summary><i><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[p.icon] || SYS}</svg></i><b>${esc(p.name)}</b><span>${esc(p.line)}</span>${PLUS}</summary><p>${esc(p.more)}</p></details></li>`).join('')}</ul><p class="pss-none" hidden></p></div>`;
        const q = inn.querySelector('input'), st = inn.querySelector('[role=status]'), none = inn.querySelector('.pss-none');
        const run = () => { const v = q.value.trim().toLowerCase(); let n = 0; inn.querySelectorAll('li').forEach((li, i) => { const ok = !v || (list[i].name + ' ' + list[i].line).toLowerCase().includes(v); li.hidden = !ok; n += ok; }); st.textContent = v ? n + ' of ' + list.length + ' ' + r.t.toLowerCase() : list.length + ' ' + r.t.toLowerCase(); none.hidden = n > 0; none.textContent = `No ${r.t.toLowerCase()} match “${q.value.trim()}”. Try a shorter word.`; };
        q.addEventListener('input', run); run(); inn.querySelector('.pss-back').addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); location.hash = ''; }); inn.querySelector('.pss-find').addEventListener('click', find); inn.scrollTop = 0;
      }
      home.hidden = true; inn.hidden = false; const was = view; view = id; if (video) video.pause();
      if (item) { const li = inn.querySelector(`li[data-id="${CSS.escape(item)}"]`); if (li) { const d = li.querySelector('details'); inn.querySelector('input').value = ''; inn.querySelector('input').dispatchEvent(new Event('input')); d.open = true; li.scrollIntoView({ block: 'center' }); li.querySelector('summary').focus({ preventScroll: true }); return; } }
      if (was !== id) inn.querySelector('h1').focus({ preventScroll: true });
    }
    let begun = false;
    function route() {
      const [id, item] = location.hash.slice(1).split('/'), from = view;
      if (id !== 'tour' && trip) { trip.destroy(); trip = null; tour.hidden = true; }
      if (id === 'tour') { if (trip) return; last = view = id; if (video) video.pause(); inn.hidden = true; tour.hidden = false; document.title = 'The Tour · Platform Studio'; trip = window.PSTour.mount(tour, { base: B, name: o.name, exit() { location.hash = ''; } }); setTimeout(() => { if (view === 'tour') home.hidden = true; }, 700); }
      else if (D[id]) { last = id; inside(id, item); document.title = ROOMS[id].t + ' · Platform Studio'; }
      else { view = ''; inn.hidden = true; home.hidden = false; document.title = 'Platform Studio'; if (busy) reset(); fit(); if (begun && from) { const a = $((root.classList.contains('pss-narrow') ? '.pss-card' : '.pss-room') + `[data-k="${from}"]`); if (a) a.focus({ preventScroll: false }); } }
      begun = true;
    }
    addEventListener('hashchange', route); route();

    // search: products and systems stay in separate lists
    const box = dlg.querySelector('input'), res = dlg.querySelector('.pss-res');
    function hits() {
      const v = box.value.trim().toLowerCase(); let h = '';
      for (const id of ['products', 'systems']) { const l = D[id].filter(p => !v || (p.name + ' ' + p.line).toLowerCase().includes(v)); if (l.length) h += `<h2>${ROOMS[id].t}</h2>` + l.map(p => `<a class="pss-hit" href="#${id}/${p.id}"><b>${esc(p.name)}</b><span>${esc(p.line)}</span></a>`).join(''); }
      put(res).html = h || `<p class="pss-none">Nothing matches “${esc(box.value.trim())}”. Try a shorter word.</p>`; res.scrollTop = 0;
    }
    function find() { box.value = ''; hits(); dlg.showModal(); box.focus(); }
    $$('.pss-home .pss-find').forEach(b => b.addEventListener('click', find)); box.addEventListener('input', hits);
    box.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = res.querySelector('a'); if (a) a.click(); } });
    dlg.querySelector('button').addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    res.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); dlg.close(); if (location.hash === a.getAttribute('href')) route(); else location.hash = a.getAttribute('href'); });
    return { destroy() { if (trip) trip.destroy(); ro.disconnect(); removeEventListener('hashchange', route); removeEventListener('pageshow', shown); root.innerHTML = ''; } };
  }
  window.PSStudio = { mount };
})();
