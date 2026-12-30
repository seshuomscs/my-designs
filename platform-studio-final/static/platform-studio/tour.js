/* The payment tour. One film from the cockpit to the landing, with live words, card and height on top.
   PSTour.mount(element, { base, name, exit }) */
(function () {
  // Writes HTML and sets the inline positions from script, so a strict Content Security Policy (style-src 'self') allows it
  const put = el => ({ set html(h) { el.innerHTML = h; el.querySelectorAll('[data-css]').forEach(e => { e.style.cssText = e.dataset.css; e.removeAttribute('data-css'); }); } });
  const I = (d, w = 20, s = 2.2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const BACK = 'M20 12H4M10 6l-6 6 6 6', HEAD = 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z', PAUSE = 'M8 5v14M16 5v14', PLAY = 'M8 5l11 7-11 7z', QUIET = 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6', LOUD = 'M4 9v6h4l5 4V5L8 9zM17 8a6 6 0 0 1 0 8M19.500 5a10 10 0 0 1 0 14';
  // name, what happens, mark on the card
  const STEPS = [
    ['Receive', 'The platform picks up the payment.', 'M4 13l5 5L20 6'],
    ['Identify the card', 'It’s a Visa credit card.', 'M3 6h18v12H3zM3 10.500h18'],
    ['Check the risk', 'No signs of fraud.', 'M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z'],
    ['Select the blueprint', 'One route fits best.', 'M4 18C10 18 9 6 20 6M16 2.500L20 6l-4 3.500'],
    ['Prepare the payment', 'The Decision Engine picks the best way to get a yes.', 'M12 21v-7M12 14L5 7M12 14l7-7M5 12V7h5M19 12V7h-5'],
    ['Approved', 'The bank says yes. The merchant knows at once.', 'M4 13l5 5L20 6'],
    ['Capture', 'The order ships. The merchant asks for the money.', 'M4 8l8-4 8 4v8.500l-8 4-8-4zM4 8l8 4 8-4M12 12v8.500'],
    ['Clear', 'We go back to the bank for the money. The Funding Hub pays the merchant.', 'M3.500 9.500L12 4.500l8.500 5zM6.500 12v5M12 12v5M17.500 12v5M4 20h16']
  ];
  const C = window.PSTourFilm, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // Sound is made here, not downloaded: engines, moving air, and a tune that gains one voice at every step.
  const Sound = () => {
    let a, f, g, m, n, pad = [], pf; const PAD = [130.81, 196, 261.63, 329.63, 392, 523.25], NOTE = [523.25, 587.33, 659.25, 783.99, 880];
    const air = (v, hz, s) => { const t = a.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, s); f.frequency.cancelScheduledValues(t); f.frequency.setTargetAtTime(hz, t, s); };
    const out = x => { if (!a.createStereoPanner) return m; const p = a.createStereoPanner(); p.pan.value = x || 0; p.connect(m); return p; };
    const bell = (hz, at, d, v, x) => { const t = a.currentTime + at, to = out(x); [[1, 1], [2, .28], [3.01, .09]].forEach(([k, w]) => { const o = a.createOscillator(), q = a.createGain(); o.frequency.value = hz * k; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(v * w, t + .008); q.gain.exponentialRampToValueAtTime(.0001, t + d / k); o.connect(q); q.connect(to); o.start(t); o.stop(t + d + .05); }); };
    const hit = (hz, at, d, v, x) => { const t = a.currentTime + at, o = a.createOscillator(), q = a.createGain(); o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * .45, t + d); q.gain.setValueAtTime(v, t); q.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(q); q.connect(out(x)); o.start(t); o.stop(t + d + .02); };
    const voices = (k, s, v = .02) => pad.forEach((q, i) => q.gain.setTargetAtTime(i < k ? v * (i > 3 ? .6 : 1) : 0, a.currentTime, s));
    const later = (k, ms) => { clearTimeout(n); n = setTimeout(() => S.cue(k), ms); };
    const S = { on: false, last: 'seat', level: 0,
      start() {
        const A = window.AudioContext || window.webkitAudioContext; if (!A || a) return; try { a = new A(); } catch (e) { return; }
        const len = a.sampleRate * 3, b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0); let z = 0; for (let i = 0; i < len; i++) { const x = Math.random() * 2 - 1; z = (z + .02 * x) / 1.02; d[i] = z * 3.2 + x * .06; } for (let i = 0; i < 4000; i++) { const u = i / 4000; d[len - 4000 + i] = d[len - 4000 + i] * (1 - u) + d[i] * u; }
        const s = a.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = 4000 / a.sampleRate; s.loopEnd = 3; f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180; g = a.createGain(); g.gain.value = 0; m = a.createGain(); m.gain.value = .7; const lim = a.createDynamicsCompressor(); s.connect(f); f.connect(g); g.connect(m); m.connect(lim); lim.connect(a.destination); s.start();
        pf = a.createBiquadFilter(); pf.type = 'lowpass'; pf.frequency.value = 900; pf.connect(m); pad = PAD.map((hz, i) => { const q = a.createGain(); q.gain.value = 0; q.connect(pf); [-3, 3].forEach(c => { const o = a.createOscillator(); o.type = 'triangle'; o.frequency.value = hz; o.detune.value = c + i; o.connect(q); o.start(); }); return q; });
        S.on = true; S.cue(S.last); if (S.level) voices(S.level, 1);
      },
      stop() { clearTimeout(n); S.on = false; if (a) a.close(); a = null; pad = []; },
      cue(k, i) {
        if (!['mark', 'yes', 'tap', 'lock', 'arrive', 'gear', 'cloud', 'hush'].includes(k)) S.last = k;
        if (k === 'board' || k === 'seat') S.level = 0; if (k === 'jet') S.level = 1; if (k === 'mark') S.level = i + 1; if (k === 'yes') S.level = 6; if (k === 'lock') S.level = 4; if (k === 'arrive') S.level = 3; if (k === 'land') S.level = 2;
        if (!a) return;
        try {
          if (k === 'board') { air(.16, 320, .8); voices(0, .4); } if (k === 'seat') { air(.12, 200, .8); voices(0, .4); }
          if (k === 'tap') { bell(783.99, .5, .7, .13); bell(1046.5, .64, 1.2, .12); }
          if (k === 'jet') { air(.75, 620, 1.3); voices(1, 2); later('cruise', 6200); } if (k === 'cruise') { air(.2, 420, 2); voices(S.level, 1); }
          if (k === 'mark') { bell(NOTE[i - 1], .04, 1.3, .085, [-.35, .35, -.2, .2, 0][i - 1]); voices(i + 1, .7); }
          if (k === 'yes') { [523.25, 659.25, 783.99, 1046.5].forEach((h, q) => bell(h, .04 + q * .09, 2.2, .1, -.45 + q * .3)); voices(6, .25, .032); }
          if (k === 'cloud') { air(.62, 900, .35); later('cruise', 900); }
          if (k === 'down') air(.3, 480, 1.8);
          if (k === 'lock') { hit(900, 0, .10, .05); hit(150, .06, .14, .36); bell(659.25, .30, 1.3, .08); voices(4, .8); }
          if (k === 'arrive') { [392, 440, 523.25, 587.33, 659.25].forEach((h, q) => bell(h, q * .14, 1.4, .05, -.6 + q * .3)); bell(1046.5, 1.1, 1.6, .09, .3); bell(1318.5, 1.2, 1.8, .07, .4); voices(3, 1); }
          if (k === 'gear') { hit(90, 0, .22, .4); hit(72, .16, .26, .32); air(.4, 560, .8); }
          if (k === 'land') { hit(1300, 0, .11, .06); hit(70, 0, .35, .5); air(.9, 760, .05); later('roll', 500); } if (k === 'roll') { air(.4, 420, .7); voices(2, .6); later('rest', 1900); }
          if (k === 'rest') { air(.05, 200, 1.2); [392, 523.25, 659.25].forEach((h, q) => bell(h, .1 + q * .16, 2.6, .07, -.3 + q * .3)); voices(0, 2.2); }
          if (k === 'hush') { air(0, 200, .15); voices(0, .15); }
        } catch (e) { /* no sound here */ }
      } }; return S; };

  function mount(root, o) {
    const film = o.base + 'film/', snd = Sound(), T = [], calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let want = true, dead = false, raf = 0, view = '', ev = 0, mark = 0, paused = false;
    const later = (f, ms) => T.push(setTimeout(() => { if (!dead) f(); }, ms)), clear = () => { T.splice(0).forEach(clearTimeout); cancelAnimationFrame(raf); };
    put(root).html = `<video class="tv" data-v="flight" muted playsinline preload="auto" tabindex="-1" aria-hidden="true" src="${film}flight.mp4"></video><img class="tv" data-v="end" alt="">
<div class="t-top"><button class="t-b tx" data-a="exit">${I(BACK)}Studio</button><button class="t-b" data-a="pause" aria-label="Pause" hidden>${I(PAUSE, 20, 3)}</button><button class="t-b" data-a="snd" aria-pressed="true" aria-label="Sound">${I(LOUD, 21, 1.8)}</button></div><div class="t-lay"></div><div class="t-live pss-sr" aria-live="polite"></div>`;
    const $ = s => root.querySelector(s), F = $('[data-v=flight]'), Z = $('[data-v=end]'), lay = $('.t-lay'), live = $('.t-live'), pb = $('[data-a=pause]'), sb = $('[data-a=snd]'); F.muted = true; F.disablePictureInPicture = true;
    const show = v => { [F, Z].forEach(q => q.classList.toggle('on', q === v)); };
    const spot = (x, y) => { const w = root.clientWidth, h = root.clientHeight, k = Math.max(w / 1920, h / 1056); return [(w - 1920 * k) / 2 + x * 1920 * k, (h - 1056 * k) / 2 + y * 1056 * k, k]; };
    const setPause = p => { paused = p; pb.innerHTML = I(p ? PLAY : PAUSE, 20, p ? 2 : 3); pb.setAttribute('aria-label', p ? 'Play' : 'Pause'); };
    const ready = (v, f) => { let d = false; const g = () => { if (!d && !dead) { d = true; f(); } }; if (v.readyState >= 3) g(); else { v.addEventListener('canplay', g, { once: true }); v.addEventListener('error', () => { if (v === F) later(finish, 200); else g(); }, { once: true }); v.load(); } };

    // 1. the cinema screen grows until you sit in the cockpit
    function board() { clear(); delete F.dataset.end; view = 'board'; mark = 0; pb.hidden = true; F.style.transform = ''; put(lay).html = '<p class="t-wait">Getting the jet ready</p>'; ready(F, () => { if (view !== 'board') return; try { if (F.currentTime > .05) F.currentTime = 0; } catch (e) {} lay.innerHTML = ''; show(F); later(seat, 450); }); }
    // 2. the card
    let card, pul; const place = () => { if (view !== 'seat') return; const w = root.clientWidth, h = root.clientHeight, small = w <= 760, cw = small ? Math.min(w * .66, 300) : Math.min(w * .27, h * .6), x = small ? w * .5 : w * .735, y = h * (small ? .5 : .55), r = spot(.5, .81), d = 560 * r[2]; Object.assign(card.style, { left: x + 'px', top: y + 'px', width: cw + 'px', height: cw * .63 + 'px', fontSize: cw + 'px' }); card.to = [r[0] - x, r[1] - y]; Object.assign(pul.style, { left: r[0] - d / 2 + 'px', top: r[1] - d / 2 + 'px', width: d + 'px', height: d + 'px' }); };
    function seat() { view = 'seat'; snd.cue('seat'); put(lay).html = `<div class="t-seat"><h1 tabindex="-1">Buckle up.</h1><p>Tap the card to start the tour.</p><div class="t-ear"><span>${I(HEAD, 24, 1.8)}Best with headphones</span><button data-a="snd" class="t-sw" role="switch" aria-checked="${want}"><i></i><em>Sound ${want ? 'on' : 'off'}</em></button></div></div><i class="t-pul"></i><button class="t-card" data-t="0" aria-label="Tap the card to start the tour"><span class="a">Platform Studio</span><span class="e"></span><span class="f">${I('M6 9.500a4 4 0 0 1 0 5M10 7a8 8 0 0 1 0 10M14 4.500a12 12 0 0 1 0 15', 24)}Tap to start</span><span class="n">Sample payment</span><span class="d">$45.00</span></button>`; card = lay.querySelector('.t-card'); pul = lay.querySelector('.t-pul'); place(); later(() => { card.dataset.t = '1'; card.focus({ preventScroll: true }); }, 60); card.onclick = tap; live.textContent = 'Buckle up. Tap the card to start the tour. Best with headphones.'; }
    function tap() { if (view !== 'seat') return; if (want && !snd.on) snd.start(); snd.cue('tap'); snd.cue('jet'); card.style.setProperty('--x', card.to[0] + 'px'); card.style.setProperty('--y', card.to[1] + 'px'); card.dataset.t = '2'; pul.remove(); lay.querySelector('.t-seat').remove(); fly(0); }
    // 3. the flight: eight steps, up to the approval and down to the runway
    const cap = k => { const c = lay.querySelector('.t-cap'); if (!c) return; if (k == null) { c.innerHTML = ''; return; } const s = k === 'ask' ? ['Asking the bank', 'Can this payment go ahead?'] : STEPS[k]; c.dataset.k = k; put(c).html = `<div>${k === 'ask' ? '' : `<b>Step ${k + 1} of 8</b>`}<h1>${s[0]}</h1><p>${s[1]}</p></div>`; live.textContent = (k === 'ask' ? '' : `Step ${k + 1} of 8. `) + s[0] + '. ' + s[1]; };
    const tag = (t, g) => { const q = lay.querySelector('.t-trip .t-tag'); if (q) { q.textContent = t; q.dataset.g = g ? 1 : 0; } }, setMark = n => { mark = n; lay.querySelectorAll('.t-sl').forEach((e, i) => { e.dataset.on = i < n ? 1 : 0; }); const tr = lay.querySelector('.t-trip'); if (tr) tr.dataset.ok = n >= 6 ? 1 : 0; tag(n >= 8 ? 'Cleared' : n === 7 ? 'Captured' : n === 6 ? 'Approved' : 'On its way', n >= 6); };
    const height = t => { const L = C.alt, u = clamp(t * 10, 0, L.length - 1.001), n = Math.floor(u), a = L[n] + (L[n + 1] - L[n]) * (u - n), i = lay.querySelector('.t-tape i'); if (i) { i.style.transform = `translateY(${(a * .062).toFixed(1)}px)`; lay.querySelector('.t-now').textContent = a < 40 ? 'On the ground' : (a > 29800 ? 30000 : Math.round(a / 50) * 50).toLocaleString('en-US') + ' ft'; } };
    function fly(from) {
      clear(); view = 'fly'; ev = 0; mark = 0; setPause(false); pb.hidden = false; const keep = card && card.isConnected ? card : null; put(lay).html = `<div class="t-cap"></div><div class="t-alt" aria-hidden="true"><div class="t-tape"><i>${Array.from({ length: 31 }, (_, i) => `<span data-css="top:${140 - i * 62}px">${(i * 1000).toLocaleString('en-US')}</span>`).join('')}</i></div><div class="t-now">On the ground</div></div><div class="t-trip"><div><b>Platform Studio</b><span class="t-tag">On its way</span></div><div class="m"><span>Sample payment</span><strong>$45.00</strong></div><div aria-hidden="true">${STEPS.map((s, i) => `<span class="t-sl" data-g="${i >= 5 ? 1 : 0}">${I(s[2], 15, 2.7)}</span>`).join('')}</div></div><button class="t-b t-skip">Skip to the landing</button>`; if (keep) lay.appendChild(keep);
      const sk = lay.querySelector('.t-skip'); sk.onclick = () => { while (ev < C.ev.length && C.ev[ev][0] < C.touch - .4) ev++; cap(null); setMark(8); if (keep) keep.remove(); F.currentTime = C.touch - .5; if (paused) toggle(); sk.remove(); snd.cue('down'); later(() => { if (view === 'fly' && F.currentTime < C.touch - 2) finish(true); }, 900); /* some servers cannot jump inside a film */ };
      try { if (Math.abs(F.currentTime - from) > .02) F.currentTime = from; } catch (e) {}
      const begin = () => { const p = F.play(); if (p) p.catch(() => setPause(true)); const loop = () => { if (dead || view !== 'fly') return; raf = requestAnimationFrame(loop); const t = F.currentTime; if (t > 0) show(F); height(t); look(); if (keep && keep.dataset.t === '2' && t > 1.0) { keep.style.setProperty('--y', keep.to[1] + root.clientHeight * .34 + 'px'); keep.dataset.t = '3'; later(() => keep.remove(), 700); }
        while (ev < C.ev.length && C.ev[ev][0] <= t) { const [, k, v] = C.ev[ev++]; if (k === 'step') cap(v); if (k === 'ask') { cap('ask'); tag('Asking'); } if (k === 'clear') cap(null); if (k === 'mark') { setMark(v); snd.cue(v === 6 ? 'yes' : v === 7 ? 'lock' : v === 8 ? 'arrive' : 'mark', v); } if (k === 'cue') snd.cue(v); if (k === 'noskip' && sk.isConnected) sk.remove(); }
        if (F.ended || t >= C.end) finish(); }; loop(); };
      ready(F, begin);
    }
    // 4. back on the ground
    function finish(still) { if (view === 'end') return; Z.src = film + 'end.webp'; clear(); view = 'end'; pb.hidden = true; F.dataset.end = 1; if (still === true) F.pause(); Z.dataset.end = 1; if (still === true || F.error) show(Z); else show(F); put(lay).html = `<div class="t-end"><span class="t-tag" data-g="1">Cleared</span><h1 tabindex="-1">One payment, end to end.</h1><p>Eight steps, from request to clearing.</p><div class="t-go"><button data-a="exit">Back to the studio</button><button data-a="again">Take the tour again</button></div></div>`; live.textContent = ''; lay.querySelector('h1').focus({ preventScroll: true }); }
    function toggle() { if (view !== 'fly') return; if (paused) { F.play().catch(() => {}); setPause(false); snd.cue('cruise'); } else { F.pause(); setPause(true); snd.cue('hush'); } }
    // the picture leans a little toward the pointer, like turning your head
    const eye = { x: 0, y: 0, a: 0, b: 0, k: 0 }, lean = e => { if (e.pointerType === 'mouse') { eye.x = e.clientX / innerWidth - .5; eye.y = e.clientY / innerHeight - .5; } };
    function look() { if (calm) return; eye.k += (1 - eye.k) * .02; eye.a += (eye.x - eye.a) * .045; eye.b += (eye.y - eye.b) * .045; F.style.transform = `translate(${(-eye.a * 2.4 * eye.k).toFixed(3)}%,${(-eye.b * 1.8 * eye.k).toFixed(3)}%) scale(${(1 + .028 * eye.k).toFixed(4)})`; }
    const click = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'exit') o.exit(); if (a === 'pause') toggle(); if (a === 'again') { F.pause(); try { F.currentTime = 0; } catch (x) {} if (F.currentTime > .5 || F.error) F.load(); board(); } if (a === 'snd') { want = !want; if (view === 'seat' || view === 'board') { if (!want) snd.stop(); } else if (want) snd.start(); else snd.stop(); sb.innerHTML = I(want ? LOUD : QUIET, 21, 1.8); sb.setAttribute('aria-pressed', want); const w = lay.querySelector('.t-sw'); if (w) { w.setAttribute('aria-checked', want); w.lastChild.textContent = 'Sound ' + (want ? 'on' : 'off'); } } };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); o.exit(); } if (e.key === ' ' && view === 'fly' && !e.target.closest('button')) { e.preventDefault(); toggle(); } };
    const hid = () => { if (document.hidden && view === 'fly' && !paused) toggle(); };
    root.addEventListener('click', click); addEventListener('pointermove', lean); addEventListener('keydown', key); addEventListener('resize', place); document.addEventListener('visibilitychange', hid);
    requestAnimationFrame(() => requestAnimationFrame(() => { root.dataset.in = '1'; })); board();
    return { destroy() { dead = true; clear(); snd.stop(); F.pause(); F.removeAttribute('src'); F.load(); root.removeEventListener('click', click); removeEventListener('keydown', key); removeEventListener('pointermove', lean); removeEventListener('resize', place); document.removeEventListener('visibilitychange', hid); root.innerHTML = ''; delete root.dataset.in; } };
  }
  window.PSTour = { mount };
})();
