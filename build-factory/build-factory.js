/* Build Factory page. BuildFactory.mount(element, settings) draws it and returns { destroy }. */
(function () {
  'use strict';
  var READY = '#0f7d57', BUILD = '#2478a8', GOLD = '#ffc94d';
  var here = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var AREAS = [
    { id: 'start', name: 'Entry', mark: '+', color: GOLD, where: 'The way in', does: 'Every new requirement comes in here. A product owner flags it for a program increment, and it shows up on the PI Board.', status: 'Flagged' },
    { id: 'intake', mark: 1, name: 'Intake and Assess', color: READY, does: 'Every new requirement is read and gets an answer: accepted, rejected, moved to a later PI, or sent back to Entry with a question.', status: 'Assessed' },
    { id: 'studio', mark: 2, name: 'Design Studio', color: READY, does: 'Accepted requirements are designed here. A copy of each finished design goes up to the Design Catalog.', status: 'Designed' },
    { id: 'size', mark: 3, name: 'Size and Prioritize', color: READY, does: 'Each design gets its points and its place in the order, above or below the line.', status: 'Sized' },
    { id: 'plan', mark: 4, name: 'Plan', color: READY, does: 'Demand is matched to what each team can take on, then spread across the sprints of the PI.', status: 'Planned' },
    { id: 'dev', mark: 5, name: 'Development', color: BUILD, does: 'Teams build the design, with agents working beside them.', status: 'Built' },
    { id: 'qe', mark: 6, name: 'QE and UAT', color: BUILD, does: 'QE tests the work, then the business tries it. If something fails, it goes back to Development.', status: 'Tested' },
    { id: 'release', mark: 7, name: 'Release', color: BUILD, does: 'The last checks before customers see it. When they pass, the barrier lifts.', status: 'Released' },
    { id: 'prod', mark: '✓', name: 'PROD', color: GOLD, where: 'The way out', does: 'The API is live. Merchants use it in store, online and in their apps.' },
    { id: 'pi', name: 'PI Board', color: READY, where: 'The centre of the factory', does: 'One place for the whole program increment. Every requirement is tracked here, and every area reports back to it.' },
    { id: 'catalog', name: 'Design Catalog', color: READY, where: 'Open to everyone', does: 'Every finished design, on a shelf anyone can browse.' },
    { id: 'showcase', name: 'Team Showcase', color: BUILD, where: 'Open to everyone', does: 'The big screen where teams show what they made.' },
    { id: 'reports', mark: '≡', name: 'Reports', color: READY, where: 'Looking at the whole factory', does: 'What happened this week, written up for teams and leaders.' }
  ];
  // Name tags inside a room, shown when you go in
  var SUBS = [['studio:portal', 'Payments Design Portal'], ['studio:meetings', 'Design Meetings'], ['dev:arceus', 'Arceus'], ['release:agents', 'Release agents'], ['reports:wsr', 'WSR Report'], ['reports:da', 'DA Reports']];
  var RIDE = [
    ['Entry', 'A new requirement comes in, flagged for a PI: faster refunds for merchants.'],
    ['Intake and Assess', 'It is clear and worth doing, so it is accepted.'],
    ['Design Studio', 'The idea becomes a design, and a copy goes up to the Design Catalog.'],
    ['Size and Prioritize', 'It gets its points and lands above the line.'],
    ['Plan', 'A team has room for it, so it gets a sprint.'],
    ['Development', 'The team builds it with Arceus. The design becomes a working API.'],
    ['QE and UAT', 'QE tests it, then the business tries it. If something fails, it goes back to Development.'],
    ['Release', 'Release agents check it, and the barrier lifts.'],
    ['PROD', 'The new API is live. Merchants use it in store, online and in their apps.']
  ];
  var ARROW = '<svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';
  var MARK = '<svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 6 88 28V72L50 94 12 72V28ZM12 28 18 31.5M88 28 82 31.5M50 94V82" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" d="M32 33H68a5 5 0 0 1 5 5V62a5 5 0 0 1-5 5H32a5 5 0 0 1-5-5V38a5 5 0 0 1 5-5ZM27 41V49H73V41ZM33 55V61H46V55Z" fill="currentColor"/></svg>';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function safe(u) { u = String(u || '').trim(); return /^(https?:\/\/|\/|\.{1,2}\/|#|\?)/i.test(u) ? u : ''; }

  function mount(el, custom) {
    var cfg = Object.assign({}, window.BUILD_FACTORY_SETTINGS || {}, custom || {});
    var links = cfg.links || {}, rooms = cfg.areas || {}, assets = cfg.assets == null ? here : cfg.assets;
    var st = { focus: null, ride: null, paused: false, menu: false, night: null, calm: null }, scene = null, noteT, gone = false;
    var root = document.createElement('div'); root.className = 'bf';
    function dot(a) { return '<span class="dot' + (a.color === GOLD ? ' gold' : '') + '" style="background:' + a.color + '">' + esc(a.mark) + '</span>'; }
    function tool(name, cls, body, extra) { // a real link when there is an address, a button until then
      var u = safe(links[name]); extra = extra || '';
      return u ? '<a class="' + cls + '" href="' + esc(u) + '" target="' + (cfg.target === '_blank' ? '_blank' : '_self') + '" rel="noopener"' + extra + '>' + body + '</a>' : '<button type="button" class="' + cls + '" data-tool="' + esc(name) + '"' + extra + '>' + body + '</button>';
    }
    root.innerHTML =
      '<canvas role="img" aria-label="A 3D factory. A belt runs from Entry past seven areas and out through a door marked PROD. The PI Board stands in the centre."></canvas><img class="still" alt="The factory, seen from above. Seven areas stand around the PI Board, from Entry to PROD." hidden>' +
      '<div class="labels">' + AREAS.slice(1, 8).concat(AREAS[12]).map(function (a) { return '<button type="button" class="lab" data-label="' + a.id + '" data-go="' + a.id + '" aria-label="Go to ' + a.name + '">' + dot(a) + '<span class="nm">' + a.name + '</span></button>'; }).join('') +
      SUBS.map(function (s) { return tool(s[1], 'lab sub', '<span class="nm">' + esc(s[1]) + '</span>', ' data-label="' + s[0] + '"'); }).join('') + '</div>' +
      '<header class="top"><div class="brand">' + MARK + '<span>Build <em>Factory.</em></span></div><div class="acts"><button type="button" class="btn hide" data-do="motion"></button><button type="button" class="btn hide" data-do="night"></button><button type="button" class="btn dark" data-do="menu"></button></div></header>' +
      '<section class="hello"><h1></h1><p>Every requirement comes in as an idea and leaves live in PROD.</p><button type="button" class="btn go big" data-do="ride">Follow a requirement</button></section>' +
      '<nav class="panel menu" aria-label="All tools" hidden>' + (cfg.menu || []).map(function (g) { return '<div><h2>' + esc(g[0]) + '</h2>' + g[1].map(function (n) { return tool(n, 'row', '<span>' + esc(n) + '</span>' + ARROW); }).join('') + '</div>'; }).join('') + '</nav>' +
      '<aside class="panel side" hidden></aside><section class="panel ride" hidden></section><div class="note" role="status" hidden></div>' +
      '<nav class="rail" aria-label="The journey">' + AREAS.slice(0, 9).map(function (a, i) { return (i ? '<span class="link" aria-hidden="true"></span>' : '') + '<button type="button" class="stage" data-go="' + a.id + '">' + dot(a) + '<span class="nm">' + a.name + '</span></button>'; }).join('') + '</nav>';
    el.appendChild(root);
    function $(q) { return root.querySelector(q); }
    var side = $('.side'), ride = $('.ride'), still = $('.still'), note = $('.note'), shown = null, mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    function isNight() { if (st.night !== null) return st.night; var h = new Date().getHours(); return cfg.light === 'day' ? false : cfg.light === 'clock' ? h >= 18 || h < 6 : true; }
    // 'on' moves everywhere, even where the computer has animations switched off (common on office machines). Phones have no button, so they follow the phone's setting.
    function calm() { return st.calm !== null ? st.calm : cfg.motion === 'off' ? true : cfg.motion === 'auto' || window.innerWidth < 760 ? mq.matches : false; }
    function draw() {
      root.classList.toggle('calm', calm()); if (scene) scene.reduce(calm()); var mo = $('[data-do="motion"]'); mo.textContent = calm() ? 'Play motion' : 'Stop motion'; mo.hidden = !scene;
      var night = isNight(), h = new Date().getHours(), home = !st.focus && st.ride === null;
      root.setAttribute('data-night', night ? '1' : '0'); if (scene) scene.night(night); else if (!still.hidden) still.src = assets + 'images/factory-' + (night ? 'night' : 'day') + '.webp';
      $('[data-do="night"]').textContent = night ? 'Day shift' : 'Night shift';
      var mb = $('[data-do="menu"]'); mb.textContent = st.menu ? 'Close' : 'All tools'; mb.setAttribute('aria-expanded', st.menu); $('.menu').hidden = !st.menu;
      $('.hello h1').textContent = (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + (cfg.userName ? ', ' + cfg.userName : '') + '.'; $('.hello').hidden = !home;
      root.querySelectorAll('.stage').forEach(function (b, i) { if (st.focus === AREAS[i].id || st.ride === i) { b.setAttribute('aria-current', 'step'); if (shown !== b) { shown = b; b.parentNode.scrollTo({ left: b.offsetLeft - 60 }); } } else b.removeAttribute('aria-current'); });
      side.hidden = !st.focus || st.menu; if (st.focus && side.dataset.id !== st.focus) { side.innerHTML = panel(st.focus); side.scrollTop = 0; } side.dataset.id = st.focus || '';
      ride.hidden = st.ride === null; if (st.ride !== null) drawRide();
    }
    function panel(id) {
      var a = AREAS.filter(function (q) { return q.id === id; })[0], r = rooms[id] || {}, tools = r.tools || [];
      return '<div class="head"><span>' + (a.where || 'Step ' + a.mark + ' of 7') + '</span><button type="button" class="plain" data-do="home">Back to factory</button></div><h2>' + a.name + '</h2><p>' + a.does + '</p>' +
        (tools.length ? '<div class="tools">' + tools.map(function (t) { return tool(t[0], 'row', '<span>' + esc(t[0]) + '<small>' + esc(t[1]) + '</small></span>' + ARROW); }).join('') + '</div>' : r.soon ? '<div class="soon">' + esc(r.soon) + '</div>' : '') +
        (a.status ? '<div class="stat">PI Board then shows<span style="background:' + (a.color === GOLD ? '#ffc94d;color:#2b1d00' : a.color) + '">' + a.status + '</span></div>' : '') +
        '<div class="pair"><button type="button" class="btn" data-do="prev">Previous</button><button type="button" class="btn" data-do="next">Next</button></div>';
    }
    function drawRide() {
      var r = RIDE[st.ride], end = st.ride === 8, key = st.ride + '|' + st.paused; if (ride.dataset.key === key) return; ride.dataset.key = key;
      if (!ride.firstChild) ride.innerHTML = '<div aria-live="polite"><b></b><span></span></div><div class="acts"><button type="button" class="btn" data-do="pause"></button><button type="button" class="btn go" data-do="skip">Next</button><button type="button" class="btn" data-do="stop"></button></div>';
      ride.querySelector('b').textContent = r[0]; ride.querySelector('span').textContent = r[1];
      var p = ride.querySelector('[data-do="pause"]'); p.textContent = st.paused ? 'Carry on' : 'Pause'; p.hidden = end || !scene; ride.querySelector('[data-do="skip"]').hidden = end; ride.querySelector('[data-do="stop"]').textContent = end ? 'Back to factory' : 'Stop';
    }
    function go(id) { st.focus = id; st.ride = null; st.paused = false; st.menu = false; if (scene) { scene.ride(false); scene.focus(id); } draw(); }
    function step(n) { var i = AREAS.map(function (a) { return a.id; }).indexOf(st.focus); go(AREAS[(i + n + AREAS.length) % AREAS.length].id); }
    function say(t) { clearTimeout(noteT); note.textContent = t; note.hidden = false; noteT = setTimeout(function () { note.hidden = true; }, 3000); }
    var DO = {
      motion: function () { st.calm = !calm(); },
      night: function () { st.night = !isNight(); }, menu: function () { st.menu = !st.menu; },
      home: function () { st.focus = null; if (scene) scene.focus(null); }, prev: function () { step(-1); }, next: function () { step(1); },
      ride: function () { st.focus = null; st.menu = false; st.paused = false; st.ride = 0; if (scene) scene.ride(true); }, stop: function () { st.ride = null; st.paused = false; if (scene) scene.ride(false); },
      pause: function () { st.paused = !st.paused; scene.pause(st.paused); }, skip: function () { st.paused = false; if (scene) scene.skip(); else st.ride = Math.min(st.ride + 1, 8); }
    };
    function click(e) {
      var t = e.target.closest('[data-go],[data-do],[data-tool]'); if (!t || !root.contains(t)) return;
      if (t.dataset.go) return go(t.dataset.go); if (t.dataset.tool) return say('No address is set for ' + t.dataset.tool + ' yet.'); DO[t.dataset.do](); draw();
    }
    function over(e) { var t = e.target.closest('.stage'); if (scene) scene.hover(t && e.type === 'mouseover' ? t.dataset.go : null); }
    root.addEventListener('click', click); $('.rail').addEventListener('mouseover', over); $('.rail').addEventListener('mouseout', over);

    function onMq() { draw(); } mq.addEventListener('change', onMq);
    draw();
    try {
      scene = window.BuildFactoryScene.create($('canvas'), root, { reduced: calm(), night: isNight(), rows: cfg.piBoardRows, onPick: go, onRide: function (n) { if (!gone && scene && st.ride !== null) { st.ride = n; draw(); } } });
    } catch (e) { scene = null; $('canvas').hidden = true; still.hidden = false; root.insertAdjacentHTML('beforeend', '<p class="no3d">3D is switched off in this browser, so this is a still picture.</p>'); } // no 3D here: show the picture, everything else still works
    draw();
    return { destroy: function () { gone = true; clearTimeout(noteT); mq.removeEventListener('change', onMq); if (scene) scene.destroy(); root.remove(); } };
  }
  window.BuildFactory = { mount: mount };
})();
