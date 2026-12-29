/* Build Factory floor. One factory around the PI Board. Needs three-lib.js (window.BuildFactoryThree). */
(function () {
  'use strict';
  // Two accents only: green gets work ready, blue builds it. Amber is always the requirement itself.
  var READY = 0x0f9d6c, BUILD = 0x2478a8, AMBER = 0xffb21a, INK = 0x12232b;
  // Where the belt runs: in at the front left, round behind the plaza, out at the front right.
  var PATH = [[-31.4, 24.6], [-30, 19.5], [-27, 10.5], [-22.6, 2], [-16.6, -5.6], [-8.8, -11.6], [0, -13.5], [8.8, -11.6], [16.6, -5.6], [22.6, 2], [27, 10.5], [30, 19.5], [31.4, 24.6]];
  // Areas on the belt: d = distance along it, w = width.
  var BASE = { intake: { d: 9.8, w: 7.4 }, studio: { d: 18.8, w: 10 }, size: { d: 27.4, w: 7 }, plan: { d: 34.7, w: 7 }, dev: { d: 60.6, w: 8.8 }, qe: { d: 70.6, w: 8.6 }, release: { d: 79.8, w: 7.4 }, prod: { d: 95, w: 6 } };
  var STOPS = ['intake', 'studio', 'size', 'plan', 'dev', 'qe', 'release', 'prod'];
  var STATUS = ['Flagged', 'Assessed', 'Designed', 'Sized', 'Planned', 'Built', 'Tested', 'Released'];
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function backOut(t) { t = clamp(t, 0, 1) - 1; return t * t * (2.2 * t + 1.2) + 1; }

  function create(canvas, root, opts) {
    var T = window.BuildFactoryThree, reduced = !!opts.reduced, night = opts.night ? 1 : 0, nightTo = night;
    var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.toneMapping = T.ACESFilmicToneMapping;
    var scene = new T.Scene(), pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture;
    var cam = new T.PerspectiveCamera(26, 1, 1, 500);
    var hemi = new T.HemisphereLight(0xffffff, 0xb9cdc6, 1); scene.add(hemi);
    var sun = new T.DirectionalLight(0xfff1dc, 3); sun.position.set(-30, 46, 34); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    var sc = sun.shadow.camera; sc.left = -50; sc.right = 50; sc.top = 36; sc.bottom = -36; sc.near = 5; sc.far = 140; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.radius = 5; scene.add(sun);
    var lamps = [];
    function lamp(x, y, z, c, k) { var p = new T.PointLight(c, 0, 24, 1.6); p.position.set(x, y, z); p.userData.k = k; scene.add(p); lamps.push(p); }

    /* ---------- the belt line ---------- */
    var curve = new T.CatmullRomCurve3(PATH.map(function (p) { return new T.Vector3(p[0], 0, p[1]); }), false, 'centripetal'); curve.arcLengthDivisions = 900;
    var LEN = curve.getLength(), N = 900, tab = [];
    (function () { for (var i = 0; i <= N; i++) { var p = curve.getPointAt(i / N), t = curve.getTangentAt(i / N); tab.push([p.x, p.z, Math.atan2(-t.z, t.x)]); } })();
    function beltAt(d, o) { var f = clamp(d / LEN, 0, 1) * N, i = Math.min(Math.floor(f), N - 1), u = f - i, a = tab[i], b = tab[i + 1]; o.x = a[0] + (b[0] - a[0]) * u; o.z = a[1] + (b[1] - a[1]) * u; o.a = a[2] + (b[2] - a[2]) * u; return o; }
    var MID = (function () { var best = 0, m = 9; for (var i = 0; i <= N; i++) if (Math.abs(tab[i][0]) < m) { m = Math.abs(tab[i][0]); best = i; } return best / N * LEN; })();
    var AREAS = {}; Object.keys(BASE).forEach(function (id) { AREAS[id] = { d: BASE[id].d, w: BASE[id].w }; });
    // The line is a mirror image: Entry sits exactly opposite PROD.
    Object.keys(AREAS).forEach(function (id) { AREAS[id].d += MID - 47.694; }); AREAS.intake.s = AREAS.size.s = AREAS.plan.s = 2.8; AREAS.qe.s = 1.9; AREAS.start = { d: LEN - AREAS.prod.d, w: 6 };

    /* ---------- materials and helpers ---------- */
    var mats = {}, glows = [], tick = [], redraw = [], world = new T.Group(); scene.add(world);
    function mat(c, o) { var k = c + JSON.stringify(o || {}); return mats[k] || (mats[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.68, metalness: 0 }, o || {}))); }
    var gl = {};
    function glow(c, day, dark) { var k = [c, day, dark].join(); if (gl[k]) return gl[k]; var m = gl[k] = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: day, roughness: 0.5 }); glows.push([m, day, dark]); return m; }
    var WHITE = mat(0xf3f6f5), WALL = mat(0xe4ebe8), STONE = mat(0xcdd8d3), DARK = mat(0x1a2a31), STEEL = mat(0x9fb0ad, { metalness: 0.35, roughness: 0.45 }), G = mat(READY), B = mat(BUILD), GD = mat(0x0a6b4a), BD = mat(0x14506f);
    var LIGHT = glow(0xffe3a3, 0.35, 2.4), GL = glow(0x43e0a4, 0.6, 2), BL = glow(0x7cc6ea, 0.6, 2), AM = glow(AMBER, 0.75, 1.5);
    function mesh(g, m, x, y, z, p) { var o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; }
    var gc = {};
    function box(w, h, d, m, x, y, z, p, r) { r = r === undefined ? Math.min(0.12, w / 3, h / 3, d / 3) : r; var k = [w, h, d, r].join(); gc[k] = gc[k] || (r ? new T.RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d)); return mesh(gc[k], m, x, y, z, p); }
    function cyl(a, b, h, m, x, y, z, p, s) { return mesh(new T.CylinderGeometry(a, b, h, s || 36), m, x, y, z, p); }
    function ball(r, m, x, y, z, p) { return mesh(new T.SphereGeometry(r, 22, 16), m, x, y, z, p); }
    function live(o) { o.userData.live = true; return o; }          // moves on its own, so it is not merged
    function grp(p, x, y, z) { var g = live(new T.Group()); g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
    function paint(w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.g = c.getContext('2d'); t.draw = function () { fn(t.g, w, h); t.needsUpdate = true; }; t.draw(); redraw.push(t); return t; }
    var FONT = '"Space Grotesk", Arial, sans-serif';
    function sign(text, w, h, color, x, y, z, p, bright) {
      var W = Math.round(w / h * 128), t = paint(W, 128, function (g) { g.clearRect(0, 0, W, 128); g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 92px ' + FONT; g.fillText(text, W / 2, 70, W - 10); });
      var o = new T.Mesh(new T.PlaneGeometry(w, h), bright === false ? new T.MeshStandardMaterial({ map: t, transparent: true }) : new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); o.position.set(x, y, z); live(o); p.add(o); return o;
    }
    if (document.fonts && document.fonts.load) document.fonts.load('700 40px "Space Grotesk"').then(function () { redraw.forEach(function (t) { t.draw(); }); }, function () { });
    // Joins everything that stands still into one mesh per material. Far fewer drawing calls.
    function bake(g) {
      g.updateMatrixWorld(true); var inv = g.matrixWorld.clone().invert(), sets = {}, gone = [];
      (function walk(o) { o.children.forEach(function (c) { if (c.userData.live || c.isInstancedMesh) return; if (c.isMesh) { var k = c.material.uuid + c.castShadow; (sets[k] = sets[k] || []).push(c); gone.push(c); } walk(c); }); })(g);
      Object.keys(sets).forEach(function (k) {
        var l = sets[k], m = T.mergeGeometries(l.map(function (c) { var q = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); Object.keys(q.attributes).forEach(function (n) { if (['position', 'normal', 'uv'].indexOf(n) < 0) q.deleteAttribute(n); }); q.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, c.matrixWorld)); return q; }));
        var o = new T.Mesh(m, l[0].material); o.castShadow = l[0].castShadow; o.receiveShadow = true; g.add(o);
      });
      gone.forEach(function (c) { c.parent.remove(c); });
    }

    /* ---------- the ground: a stage that follows the belt ---------- */
    var ground = new T.Group(); world.add(ground);
    var floorMat = mat(0xe3eae7), edgeMat = mat(0xa9bdb5);
    (function () {
      function slab(off, zf, y, h, m) {
        var s = new T.Shape(), first = true;
        for (var i = 0; i <= N * 0.955; i += 12) { var p = tab[i], x = p[0] - Math.sin(p[2]) * off, z = p[1] - Math.cos(p[2]) * off; if (z > zf) continue; if (first) { s.moveTo(x, -zf); first = false; } s.lineTo(x, -z); if (i + 12 > N * 0.955) { s.lineTo(x, -zf); } }
        s.closePath();
        var o = mesh(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.3, bevelSegments: 3 }), m, 0, y - h - 0.3, 0, ground); o.rotation.x = -Math.PI / 2; o.castShadow = false;
      }
      slab(9.4, 20.4, 0, 0.7, floorMat); slab(8.8, 19.8, -1.2, 0.5, edgeMat);
      var sh = new T.Mesh(new T.PlaneGeometry(220, 160), new T.ShadowMaterial({ opacity: 0.12 })); sh.rotation.x = -Math.PI / 2; sh.position.y = -4; sh.receiveShadow = true; scene.add(sh);
      // plaza rings around the PI Board
      [[22.5, 22.62]].forEach(function (r) { var q = mesh(new T.RingGeometry(r[0], r[1], 90, 1, Math.PI + 0.5, Math.PI - 1), mat(0xb9cac3), 0, 0.02, -9, ground); q.rotation.x = -Math.PI / 2; q.castShadow = false; });
      var leaf = [mat(0x4f9d7c), mat(0x6fb596), mat(0x3c8567)], trunk = mat(0x7b6a5b);
      [[-15.4, 16.4, 0.9], [15.4, 16.4, 0.9]].forEach(function (p, n) {
        cyl(0.75 * p[2], 0.85 * p[2], 0.45, WHITE, p[0], 0.22, p[1], ground, 24); cyl(0.13, 0.16, 1, trunk, p[0], 0.8, p[1], ground, 8); mesh(new T.IcosahedronGeometry(1.05 * p[2], 3), leaf[n % 3], p[0], 1.95 * p[2] + 0.15, p[1], ground);
      });
    })();

    /* ---------- the belt itself ---------- */
    var beltMove = 0;
    (function () {
      function ribbon(w, y0, y1, m) {
        var v = [], ix = [], i, k, S = 260;
        for (i = 0; i <= S; i++) { var p = beltAt(LEN * i / S, {}), nx = Math.sin(p.a) * w / 2, nz = Math.cos(p.a) * w / 2; [[p.x - nx, y0, p.z - nz], [p.x - nx, y1, p.z - nz], [p.x - nx, y1, p.z - nz], [p.x + nx, y1, p.z + nz], [p.x + nx, y1, p.z + nz], [p.x + nx, y0, p.z + nz]].forEach(function (q) { v.push(q[0], q[1], q[2]); }); }
        for (i = 0; i < S; i++) for (k = 0; k < 6; k += 2) { var a = i * 6 + k, b = a + 1, c = a + 6, d = a + 7; ix.push(a, b, c, b, d, c); }
        var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(v.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals();
        var mm = m.clone(); mm.side = T.DoubleSide; var o = mesh(g, mm, 0, 0, 0, world); live(o); return o;
      }
      ribbon(2.7, 0, 0.55, mat(0xc4d1cc)); ribbon(2.05, 0.5, 0.6, mat(0x22323a, { roughness: 0.9 }));
      var n = 150, step = LEN / n, sl = new T.InstancedMesh(new T.BoxGeometry(0.09, 0.05, 1.8), mat(0x47595f), n), o = new T.Object3D(), b = {}; sl.frustumCulled = false; sl.receiveShadow = true; world.add(sl);
      tick.push(function () { for (var i = 0; i < n; i++) { beltAt((i * step + beltMove) % LEN, b); o.position.set(b.x, 0.61, b.z); o.rotation.y = b.a; o.updateMatrix(); sl.setMatrixAt(i, o.matrix); } sl.instanceMatrix.needsUpdate = true; });
    })();

    /* ---------- people and helper bots ---------- */
    var skin = [mat(0xf0c7a4), mat(0xa9734d), mat(0x6f4a33), mat(0xd9a47a)], capG = new T.CapsuleGeometry(0.25, 0.52, 6, 14), headG = new T.SphereGeometry(0.22, 18, 14), pn = 0;
    var SHIRT = [0xf3f6f5, 0x34525c, 0x9ad9c0, 0xb0dcee, 0xffd27a];
    function person(x, z, p, turn, y) { var g = new T.Group(); g.position.set(x, y || 0, z); g.rotation.y = turn || 0; p.add(g); mesh(capG, mat(SHIRT[pn % 5]), 0, 0.51, 0, g); mesh(headG, skin[pn++ % 4], 0, 1.2, 0, g); return g; }
    function bot(c, lit, x, z, p, turn, i) { // an agent: round shell, one bright visor, floats
      var g = grp(p, x, 0.75, z); g.rotation.y = turn || 0; mesh(new T.CapsuleGeometry(0.46, 0.34, 8, 20), WHITE, 0, 0.45, 0, g); box(0.66, 0.3, 0.2, DARK, 0, 0.68, 0.36, g, 0.09); [-0.14, 0.14].forEach(function (q) { ball(0.065, lit, q, 0.68, 0.47, g); });
      var c1 = cyl(0.5, 0.42, 0.16, c, 0, 0.05, 0, g, 24); c1.castShadow = false; cyl(0.025, 0.025, 0.3, DARK, 0, 1.2, 0, g, 6); ball(0.08, lit, 0, 1.38, 0, g);
      var arms = [-0.56, 0.56].map(function (q) { var a = new T.Group(); a.position.set(q, 0.45, 0.1); g.add(a); mesh(new T.CapsuleGeometry(0.09, 0.4, 4, 10), c, 0, 0, 0.22, a).rotation.x = 1.4; return a; });
      bakeBot(g, arms); tick.push(function (t) { g.position.y = 0.72 + Math.sin(t * 2.2 + i) * 0.09; arms.forEach(function (a, k) { a.rotation.x = Math.sin(t * 5 + i + k * 2.4) * 0.35; }); }); return g;
    }
    function bakeBot(g, arms) { arms.forEach(live); bake(g); }
    function walker(ax, az, bx, bz, sp, off) { var g = grp(world, ax, 0, az), q = person(0, 0, g); q.position.set(0, 0, 0); bake(g); tick.push(function (t) { var k = (t * sp + off) % 2, u = ease(k < 1 ? k : 2 - k); g.position.set(ax + (bx - ax) * u, Math.abs(Math.sin(t * 9 + off * 9)) * 0.07, az + (bz - az) * u); }); }
    walker(-13, 7, -4, 2, 0.08, 0); walker(12, 8, 4, 1, 0.08, 0.9);

    /* ---------- one area: a pad, a room open to the plaza ---------- */
    var groups = {}, pads = {}, picks = [], frames = {}, tmp = {};
    function toWorld(id, x, y, z) { var f = frames[id]; return [f.x + Math.cos(f.a) * x + Math.sin(f.a) * z, y, f.z - Math.sin(f.a) * x + Math.cos(f.a) * z]; }
    function area(id, h, pz, pd) {
      var a = AREAS[id], f = beltAt(a.d, {}); frames[id] = f; var g = new T.Group(); g.position.set(f.x, 0, f.z); g.rotation.y = f.a; world.add(g); groups[id] = g;
      pad(id, g.position.x, g.position.z, f.a, a.w, pd || 10.6, pz === undefined ? -2.6 : pz, h, a.d < MID ? READY : BUILD); return g;
    }
    function pad(id, x, z, a, w, d, pz, h, c) {
      var holder = new T.Group(); holder.position.set(x, 0, z); holder.rotation.y = a; world.add(holder);
      var m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: 0.14, depthWrite: false }), s = new T.Shape(), p = w / 2 + 0.2, q = d / 2, r = 0.9;
      s.moveTo(-p + r, -q); s.lineTo(p - r, -q); s.quadraticCurveTo(p, -q, p, -q + r); s.lineTo(p, q - r); s.quadraticCurveTo(p, q, p - r, q); s.lineTo(-p + r, q); s.quadraticCurveTo(-p, q, -p, q - r); s.lineTo(-p, -q + r); s.quadraticCurveTo(-p, -q, -p + r, -q);
      var o = new T.Mesh(new T.ShapeGeometry(s, 8), m); o.rotation.x = -Math.PI / 2; o.position.set(0, 0.03, pz); o.receiveShadow = true; holder.add(o); pads[id] = m;
      var k = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false })); k.position.set(0, h / 2, pz); k.userData.id = id; holder.add(k); picks.push(k);
    }
    function room(g, w, h, main, dark, lit) {
      box(w, 0.2, 6, WHITE, 0, 0.1, -4.7, g, 0.06); box(w, h, 0.35, WALL, 0, h / 2, -7.55, g); box(w - 0.5, h - 1.2, 0.08, dark, 0, h / 2 + 0.25, -7.34, g, 0.03);
      [-1, 1].forEach(function (s) { box(0.35, h, 3, main, s * (w / 2 - 0.17), h / 2, -6.1, g); box(0.35, 1.1, 2.9, WALL, s * (w / 2 - 0.17), 0.55, -3.2, g); });
      box(w + 0.5, 0.42, 3.7, main, 0, h + 0.2, -6, g, 0.14); box(w - 1.4, 0.16, 2.3, WHITE, 0, h + 0.46, -6, g, 0.06); box(w - 0.7, 0.12, 0.12, lit, 0, h - 0.08, -4.3, g, 0.03).castShadow = false;
    }

    /* ---------- the work: a written requirement, a blueprint, then the real thing ---------- */
    function noteTex(ok) { return paint(128, 160, function (g) { g.fillStyle = '#fff8e2'; g.fillRect(0, 0, 128, 160); g.fillStyle = '#ffb21a'; g.fillRect(0, 0, 128, 34); g.fillStyle = '#7d7050';[52, 70, 88, 106].forEach(function (y, i) { g.fillRect(16, y, [94, 78, 90, 46][i], 8); }); if (ok) { g.strokeStyle = '#0f8f62'; g.lineWidth = 16; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(62, 128); g.lineTo(80, 146); g.lineTo(112, 108); g.stroke(); } }); }
    var bp = paint(128, 128, function (g) { g.fillStyle = '#0c8a5d'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,.26)'; g.lineWidth = 1.5; for (var i = 16; i < 128; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(26, 30, 30, 24); g.strokeRect(72, 70, 30, 24); g.beginPath(); g.moveTo(56, 42); g.lineTo(87, 42); g.lineTo(87, 70); g.stroke(); });
    function faceTex(on) { return paint(128, 96, function (g) { g.fillStyle = on ? '#19c283' : '#4c5c64'; g.fillRect(0, 0, 128, 96); if (on) { g.strokeStyle = '#fff'; g.lineWidth = 15; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(38, 50); g.lineTo(57, 69); g.lineTo(92, 28); g.stroke(); } }); }
    function em(t, d, n) { var m = new T.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: d, roughness: 0.55 }); glows.push([m, d, n]); return m; }
    var BP = em(bp, 0.12, 0.55), N0 = em(noteTex(false), 0.15, 0.6), N1 = em(noteTex(true), 0.15, 0.6), OFF = new T.MeshStandardMaterial({ map: faceTex(false) }), ON = em(faceTex(true), 0.4, 1.1);
    function apiTex(ok) { return paint(256, 256, function (g) {
      g.fillStyle = '#1a6590'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#a8dcf3'; g.lineWidth = 10; g.strokeRect(16, 16, 224, 224); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 104px ' + FONT; g.fillText('API', 128, ok ? 104 : 134);
      if (ok) { g.fillStyle = '#1fc98a'; g.beginPath(); g.roundRect(64, 164, 128, 54, 27); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(108, 192); g.lineTo(122, 206); g.lineTo(150, 177); g.stroke(); } }); }
    var API0 = em(apiTex(false), 0.18, 0.6), API1 = em(apiTex(true), 0.22, 0.75);
    function board(p, w, h, x, y, z, fn, d) { box(w + 0.16, h + 0.16, 0.12, WHITE, x, y, z - 0.08, p, 0.05); var k = 150, t = paint(Math.round(w * k), Math.round(h * k), function (q, W, H) { q.fillStyle = '#0c212b'; q.fillRect(0, 0, W, H); q.lineCap = q.lineJoin = 'round'; q.textBaseline = 'middle'; fn(q, W, H); }); var o = mesh(new T.PlaneGeometry(w, h), em(t, d || 0.4, 0.85), x, y, z, p); live(o); o.castShadow = false; return o; }
    function tickMark(q, x, y, s, c) { q.strokeStyle = c; q.lineWidth = s * 0.3; q.beginPath(); q.moveTo(x - s * 0.5, y); q.lineTo(x - s * 0.1, y + s * 0.4); q.lineTo(x + s * 0.6, y - s * 0.4); q.stroke(); }
    function makeBox() {
      var g = new T.Group(), m = [];
      function part(a, b) { var o = new T.Group(); o.userData.r = [a, b]; g.add(o); m.push(o); return o; }
      [[0, 0, N0], [1, 1, N1]].forEach(function (q) { var p = part(q[0], q[1]), h = new T.Group(); h.rotation.x = -0.16; h.position.y = 0.94; p.add(h); box(1.3, 0.16, 0.8, mat(0xc9a77c), 0, 0.08, 0, p, 0.04); box(1.3, 1.62, 0.12, WHITE, 0, 0, 0, h, 0.03); mesh(new T.PlaneGeometry(1.24, 1.55), q[2], 0, 0, 0.065, h).castShadow = false; });
      box(1.4, 1.4, 1.4, BP, 0, 0.7, 0, part(2, 4), 0);
      var tag = part(3, 4); cyl(0.42, 0.42, 0.14, AM, 0, 1.46, 0, tag, 28); cyl(0.2, 0.2, 0.2, WHITE, 0, 1.47, 0, tag, 20);
      box(1.48, 0.26, 1.48, B, 0, 0.7, 0, part(4, 4), 0.04); box(1.4, 1.4, 1.4, API0, 0, 0.7, 0, part(5, 5), 0); box(1.4, 1.4, 1.4, API1, 0, 0.7, 0, part(6, 9), 0);
      var fl = part(7, 7); cyl(0.04, 0.04, 1.2, DARK, 0.45, 1.95, 0, fl, 8); box(0.8, 0.46, 0.06, mat(0x19c283), 0.05, 2.35, 0, fl, 0.02);
      m.forEach(function (p) { bake(p); p.visible = false; }); g.userData = { m: m, pop: 9, level: -1, d: 0 }; return g;
    }
    function setLevel(b, n) { var u = b.userData; if (u.level === n) return; if (n > u.level && u.level >= 0) { u.pop = 0; if (n <= 7 && (!ride || b === hero)) pulse(n); } u.level = n; u.m.forEach(function (p) { p.visible = n >= p.userData.r[0] && n <= p.userData.r[1]; }); }
    var flow = [], hero = makeBox(), SPEED = 0.95; hero.visible = false; world.add(hero);
    for (var bi = 0; bi < 8; bi++) { var bx = makeBox(); bx.userData.d = (bi + 0.45) * LEN / 8; world.add(bx); flow.push(bx); }
    function boxes() { return ride ? (ride.d > 0 ? [hero] : []) : flow; }
    function stopAt(id) { return AREAS[id].d + (AREAS[id].s || 0); }
    function near(id) { var s = stopAt(id), m = 9; boxes().forEach(function (b) { m = Math.min(m, Math.abs(b.userData.d - s)); }); return ease(1 - m / 3); }

    /* ---------- light lines: every area reports to the PI Board ---------- */
    var lines = ['start'].concat(STOPS.slice(0, 7)).map(function (id, i) {
      var f = beltAt(AREAS[id].d, {}), s = [f.x + Math.sin(f.a) * 2.2, f.z + Math.cos(f.a) * 2.2], e = [(i - 3.5) * 0.85, -10.6], c = i < 5 ? READY : BUILD, L = Math.hypot(e[0] - s[0], e[1] - s[1]);
      var m = glow(c, 0.25, 1.1), o = box(L, 0.04, 0.13, m, (s[0] + e[0]) / 2, 0.05, (s[1] + e[1]) / 2, world, 0); o.rotation.y = Math.atan2(-(e[1] - s[1]), e[0] - s[0]); o.castShadow = false;
      var p = mesh(new T.SphereGeometry(0.3, 16, 12), i < 5 ? GL : BL, 0, 0.3, 0, world); p.scale.set(2.6, 0.7, 1); p.rotation.y = o.rotation.y; p.visible = false; p.castShadow = false; return { s: s, e: e, p: p, u: 9, L: L };
    });
    // The PI Board is a table. When a light reaches it, one row moves on to its next status.
    var rows = (opts.rows || []).slice(0, 6).map(function (r) { return { name: String(r.name), pts: r.points, pri: Math.max(0, ['high', 'medium', 'low'].indexOf(r.priority)), st: Math.max(0, STATUS.indexOf(r.status)), hot: 0 }; }), stamp = 0, mine = null;
    function arrive(i) {
      var r = null; if (ride) { mine = i; stamp++; return; }
      if (i === 0) r = rows.slice().sort(function (a, b) { return b.st - a.st; })[0]; else rows.forEach(function (q) { if (q.st === i - 1) r = q; });
      if (!r) return; r.st = i; r.hot = 3; stamp++;
    }
    function pulse(i) { if (lines[i]) lines[i].u = 0; }
    tick.push(function (t, dt) { lines.forEach(function (l, i) { if (l.u > 1) { l.p.visible = false; return; } l.u += dt * 17 / Math.max(l.L, 12); var u = ease(l.u); l.p.visible = true; l.p.position.set(l.s[0] + (l.e[0] - l.s[0]) * u, 0.25, l.s[1] + (l.e[1] - l.s[1]) * u); if (l.u >= 1) arrive(i); }); });

    /* ---------- centre: the PI Board high-rise, with the catalog and the showcase as its wings ---------- */
    (function () {
      var g = new T.Group(); g.position.set(0, 0, -13.5); world.add(g); groups.pi = g; frames.pi = { x: 0, z: -13.5, a: 0 };
      pad('pi', 0, -13.5, 0, 12.6, 8, 0.4, 15, READY);
      var win = paint(256, 512, function (q) { q.fillStyle = '#15303a'; q.fillRect(0, 0, 256, 512); for (var y = 0; y < 16; y++) for (var x = 0; x < 8; x++) { q.fillStyle = (x * 7 + y * 5) % 9 > 3 ? '#ffe2a0' : '#24505c'; q.fillRect(10 + x * 31, 12 + y * 31, 19, 17); } });
      var sk = em(win, 0.3, 0.95); box(9.4, 16.6, 3.6, mat(INK), 0, 8.3, -3.6, g, 0.2);
      [-1, 1].forEach(function (s) { var w = mesh(new T.PlaneGeometry(3.2, 15.6), sk, s * 4.72, 8.3, -3.6, g); w.rotation.y = s * Math.PI / 2; });
      // the name of the place, in lit letters
      var nameTex = paint(1376, 448, function (q, W, H) { q.fillStyle = '#0c1c24'; q.fillRect(0, 0, W, H); q.textBaseline = 'middle'; q.textAlign = 'left'; q.font = '700 200px ' + FONT; var a = q.measureText('Build ').width, b = q.measureText('Factory').width, k = Math.min(1, (W - 90) / (a + b)); q.save(); q.translate(W / 2, H / 2 + 8); q.scale(k, k); q.shadowBlur = 34; q.shadowColor = 'rgba(255,255,255,.55)'; q.fillStyle = '#fff'; q.fillText('Build ', -(a + b) / 2, 0); q.shadowColor = 'rgba(67,224,164,.8)'; q.fillStyle = '#43e0a4'; q.fillText('Factory', -(a + b) / 2 + a, 0); q.restore(); });
      var top = new T.Mesh(new T.PlaneGeometry(8.9, 2.9), new T.MeshBasicMaterial({ map: nameTex, toneMapped: false })); top.position.set(0, 14.95, -1.77); live(top); g.add(top);
      [13.62, 16.4].forEach(function (y) { box(9.1, 0.1, 0.12, GL, 0, y, -1.74, g, 0.02).castShadow = false; });
      box(10, 0.4, 4.2, WHITE, 0, 16.8, -3.6, g); box(5, 0.9, 2.6, G, 0, 17.4, -3.6, g); cyl(0.08, 0.1, 4.6, STEEL, 0, 20, -3.6, g, 10); ball(0.2, AM, 0, 22.35, -3.6, g);
      var fg = new T.PlaneGeometry(3.5, 1.9, 16, 4), fx = paint(448, 243, function (q, W, H) { q.fillStyle = '#0f9d6c'; q.fillRect(0, 0, W, H); q.fillStyle = '#fff'; q.save(); q.translate(W / 2 - 112, H / 2 - 112); q.scale(2.24, 2.24); q.strokeStyle = '#fff'; q.lineWidth = 8; q.lineCap = q.lineJoin = 'round';
        // the mark: a payment card inside the block we ship
        q.stroke(new Path2D('M50 6 88 28V72L50 94 12 72V28ZM12 28 18 31.5M88 28 82 31.5M50 94V82')); q.fill(new Path2D('M32 33H68a5 5 0 0 1 5 5V62a5 5 0 0 1-5 5H32a5 5 0 0 1-5-5V38a5 5 0 0 1 5-5ZM27 41V49H73V41ZM33 55V61H46V55Z'), 'evenodd'); q.restore(); }), fm = em(fx, 0.12, 0.55); fm.side = T.DoubleSide;
      var flag = live(mesh(fg, fm, 1.83, 21.2, -3.6, g)), fp = fg.attributes.position, f0 = fp.array.slice();
      tick.push(function (t) { for (var n = 0; n < fp.count; n++) { var x = f0[n * 3] + 1.75, k = x / 3.5; fp.setZ(n, Math.sin(x * 1.9 - t * 4.2) * 0.34 * k); fp.setY(n, f0[n * 3 + 1] - k * k * 0.18 + Math.sin(x * 1.3 - t * 3.4) * 0.07 * k); } fp.needsUpdate = true; fg.computeVertexNormals(); });
      [-1, 1].forEach(function (s) { box(1.5, 5.6, 4.6, WHITE, s * 5.9, 2.8, 0, g, 0.16); box(0.12, 4.6, 0.12, GL, s * 5.05, 2.6, 2.35, g, 0.03); }); box(13.4, 0.8, 4.8, G, 0, 5.5, 0, g, 0.16);
      box(13.4, 7.8, 1, mat(INK), 0, 9.7, 1.2, g, 0.22);
      var sig = -1, tx = paint(1280, 736, function (q) {
        var CL = ['#ffc35a', '#27d391', '#27d391', '#27d391', '#27d391', '#74c0e6', '#74c0e6', '#ffffff'];
        q.fillStyle = '#0c1c24'; q.fillRect(0, 0, 1280, 736); q.textBaseline = 'middle'; q.textAlign = 'left'; q.fillStyle = '#fff'; q.font = '700 104px ' + FONT; q.fillText('PI Board', 40, 72);
        ['PI', 'Team', 'Status'].forEach(function (f, i) { var x = 628 + i * 212; q.fillStyle = '#1c3844'; q.beginPath(); q.roundRect(x, 34, 196, 72, 16); q.fill(); q.fillStyle = '#dbe8e4'; q.font = '600 40px ' + FONT; q.fillText(f, x + 22, 72); q.beginPath(); q.moveTo(x + 150, 62); q.lineTo(x + 178, 62); q.lineTo(x + 164, 80); q.fill(); });
        (rows || []).forEach(function (o, i) {
          var y = 134 + i * 98 + (i > 3 ? 14 : 0), st = o.st, me = mine !== null && i === 0; if (me) st = mine; var dim = mine !== null && !me, c = st < 0 ? '#93a7a5' : CL[st];
          q.globalAlpha = dim ? 0.38 : 1; q.fillStyle = me || o.hot > 0 ? '#234653' : '#142b36'; q.beginPath(); q.roundRect(28, y, 1224, 86, 14); q.fill(); if (me) { q.strokeStyle = '#ffc35a'; q.lineWidth = 6; q.stroke(); }
          q.fillStyle = c; q.beginPath(); q.arc(72, y + 43, 20, 0, 7); q.fill(); if (st === 7) { q.strokeStyle = '#0c1c24'; q.lineWidth = 7; q.lineCap = q.lineJoin = 'round'; q.beginPath(); q.moveTo(63, y + 44); q.lineTo(70, y + 51); q.lineTo(82, y + 36); q.stroke(); }
          q.fillStyle = '#f2f8f6'; q.font = '600 48px ' + FONT; q.fillText(o.name, 112, y + 46, 420);
          q.fillStyle = '#2b4c58'; q.beginPath(); q.roundRect(600, y + 14, 74, 58, 12); q.fill(); q.fillStyle = '#fff'; q.textAlign = 'center'; q.font = '700 42px ' + FONT; q.fillText(String(o.pts), 637, y + 46);
          q.fillStyle = ['#ff7a6b', '#ffc35a', '#74c0e6'][o.pri]; q.beginPath(); if (o.pri === 0) { q.moveTo(740, y + 60); q.lineTo(790, y + 60); q.lineTo(765, y + 24); } else if (o.pri === 1) { q.rect(740, y + 28, 50, 10); q.rect(740, y + 48, 50, 10); } else { q.moveTo(740, y + 28); q.lineTo(790, y + 28); q.lineTo(765, y + 62); } q.fill();
          q.fillStyle = c; q.beginPath(); q.roundRect(858, y + 12, 370, 62, 31); q.fill(); q.fillStyle = '#0a1c22'; q.font = '700 44px ' + FONT; q.fillText(st < 0 ? 'New' : STATUS[st], 1043, y + 45); q.textAlign = 'left'; q.globalAlpha = 1;
        });
        q.fillStyle = '#ffb21a'; q.fillRect(28, 528, 1224, 7); // the line
      });
      var scr = new T.Mesh(new T.PlaneGeometry(12.6, 7.24), new T.MeshBasicMaterial({ map: tx, toneMapped: false })); scr.position.set(0, 9.7, 1.72); live(scr); g.add(scr);
      tick.push(function (t, dt) { rows.forEach(function (o) { if (o.hot > 0) { o.hot -= dt; if (o.hot <= 0) stamp++; } }); if (stamp !== sig) { sig = stamp; tx.draw(); } });
      [-1.6, 1.6].forEach(function (x, i) { person(x, 4.2, g, 3 + i); }); bake(g);

      function wing(id, s, title) {
        var w = new T.Group(); w.position.set(s * 9.1, 1.7, -11.2); w.scale.setScalar(0.87); w.userData.k = 0.87; w.rotation.y = -s * 0.46; world.add(w); groups[id] = w; frames[id] = { x: s * 9.6, z: -11, a: -s * 0.52 };
        var k = new T.Mesh(new T.BoxGeometry(6.4, 8, 2), new T.MeshBasicMaterial({ visible: false })); k.position.set(0, 7.6, 0); k.userData.id = id; w.add(k); live(k); picks.push(k);
        box(6.6, 6.4, 0.8, mat(INK), 0, 7.6, -0.2, w, 0.2); box(6.6, 0.24, 1.2, s < 0 ? G : B, 0, 4.4, 0, w, 0.06); box(3, 0.5, 0.5, STEEL, -s * 3.6, 6, -0.7, w); box(3, 0.5, 0.5, STEEL, -s * 3.6, 9, -0.7, w); sign(title, 5.7, 0.98, '#ffffff', 0, 10, 0.23, w); return w;
      }
      var c = wing('catalog', -1, 'Design Catalog'), tones = [glow(0x27d391, 0.35, 0.8), glow(0x9af0cd, 0.35, 0.8), mat(0x0f7f58), glow(0xe9fff6, 0.3, 0.7)];
      for (var r = 0; r < 3; r++) { box(6, 0.12, 0.9, WHITE, 0, 4.86 + r * 1.5, 0.45, c, 0.03); for (var k = 0; k < 15; k++) if ((k * 5 + r * 3) % 9) { var h = 0.95 + (k * 7 + r) % 4 * 0.08; box(0.28, h, 0.62, tones[(k * 3 + r) % 4], -2.7 + k * 0.386, 4.92 + r * 1.5 + h / 2, 0.45, c, 0.03); } }
      bake(c);
      var sh = wing('showcase', 1, 'Team Showcase'), last = -1, tv = paint(640, 440, function () { }), sm = new T.Mesh(new T.PlaneGeometry(5.9, 4.4), new T.MeshBasicMaterial({ map: tv, toneMapped: false })); sm.position.set(0, 7.05, 0.23); live(sm); sh.add(sm); bake(sh);
      tick.push(function (t) {
        var f = Math.floor(t * 12); if (f === last) return; last = f; var x = tv.g, k = (t % 8) / 8, i; x.fillStyle = '#0f3a50'; x.fillRect(0, 0, 640, 440);
        var P = [[110, 120], [110, 290], [300, 205], [510, 120], [510, 290]], E = [[0, 2], [1, 2], [2, 3], [2, 4]]; x.lineWidth = 7; x.strokeStyle = '#8fcfec';
        E.forEach(function (e, i) { var u = ease(k * 7 - i * 0.8), a = P[e[0]], b = P[e[1]]; if (u > 0) { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); x.stroke(); } });
        P.forEach(function (p, i) { var u = backOut(k * 7 - i * 0.6 + 0.6); if (u <= 0) return; x.fillStyle = i === 2 ? '#fff' : '#3f9fce'; x.beginPath(); x.roundRect(p[0] - 60 * u, p[1] - 38 * u, 120 * u, 76 * u, 14); x.fill(); });
        x.fillStyle = '#fff'; for (i = 0; i < 4 && k > 0.5; i++) { var q = (k * 5 + i * 0.25) % 1, e = E[i], a = P[e[0]], b = P[e[1]]; x.beginPath(); x.arc(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 10, 0, 7); x.fill(); }
        x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(40, 396, 560, 8); x.fillStyle = '#fff'; x.fillRect(40, 396, 560 * k, 8); tv.needsUpdate = true;
      });
      lamp(0, 7, -4, 0x9ff0d0, 1.1);
      // a finished design sends a copy up to the catalog
      var cp = box(1, 1, 1, BP, 0, 0, 0, world, 0), A = beltAt(AREAS.studio.d + 1, {}); cp.visible = false;
      tick.push(function () { var u = -1; boxes().forEach(function (b) { var q = (b.userData.d - AREAS.studio.d - 0.4) / 3; if (q > 0 && q < 1) u = q; }); cp.visible = u > 0; if (u > 0) { var e = ease(u); cp.position.set(A.x + (-9.4 - A.x) * e, 1.6 + e * 6 + Math.sin(e * Math.PI) * 5, A.z + (-10.2 - A.z) * e); cp.rotation.y = e * 5; cp.scale.setScalar(1 - e * 0.55); } });
    })();

    /* ---------- 1 Intake and Assess: one gate, four answers ---------- */
    (function () {
      var g = area('intake', 5.6), w = 7.4; room(g, w, 4.6, G, GD, LIGHT);
      var sym = [['#27d391', function (q) { q.moveTo(36, 66); q.lineTo(56, 86); q.lineTo(94, 42); }], ['#ffb21a', function (q) { q.arc(64, 64, 30, 0, 7); q.moveTo(64, 44); q.lineTo(64, 64); q.lineTo(78, 72); }], ['#7cc6ea', function (q) { q.arc(64, 50, 18, Math.PI, Math.PI * 2.4); q.lineTo(64, 80); q.moveTo(64, 98); q.lineTo(64, 99); }], ['#ff7a6b', function (q) { q.moveTo(42, 42); q.lineTo(86, 86); q.moveTo(86, 42); q.lineTo(42, 86); }]];
      sym.forEach(function (s, i) {
        var t = paint(128, 128, function (q) { q.fillStyle = '#0e2530'; q.fillRect(0, 0, 128, 128); q.strokeStyle = s[0]; q.lineWidth = 13; q.lineCap = q.lineJoin = 'round'; q.save(); q.translate(16, -4); q.scale(0.75, 0.75); q.beginPath(); s[1](q); q.stroke(); q.restore(); q.fillStyle = '#fff'; q.textAlign = 'center'; q.font = '700 27px ' + FONT; q.fillText(['Accept', 'Later', 'Ask', 'Reject'][i], 64, 116); }), m = new T.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.6 }), x = -2.7 + i * 1.8;
        box(1.55, 1.55, 0.2, WHITE, x, 2.85, -7.2, g, 0.08); var p = mesh(new T.PlaneGeometry(1.35, 1.35), m, x, 2.85, -7.08, g); live(p); p.castShadow = false; box(1.3, 0.9, 1.6, STONE, x, 0.65, -6.2, g, 0.08); box(1.1, 0.06, 1.3, DARK, x, 1.1, -6.2, g, 0.02);
        tick.push(function (t) { m.emissiveIntensity = i === 0 ? 0.6 + near('intake') * 1.4 : 0.55 + Math.max(0, Math.sin(t * 1.1 + i * 1.7)) * 0.35; });
      });
      [-1.55, 1.55].forEach(function (z) { box(0.5, 3.6, 0.45, WHITE, 2.8, 1.8, z, g); }); box(0.8, 0.5, 3.7, G, 2.8, 3.75, 0, g); 
      var bm = new T.Mesh(new T.PlaneGeometry(2.5, 2.8), new T.MeshBasicMaterial({ color: 0x43e0a4, transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false })); bm.rotation.y = Math.PI / 2; bm.position.y = 2; live(bm); g.add(bm); tick.push(function (t) { bm.position.x = 2.8 + Math.sin(t * 2.6) * 0.5; bm.material.opacity = 0.14 + near('intake') * 0.45; });
      box(2, 0.85, 0.9, WHITE, -2.4, 0.6, -3.4, g); person(-2.4, -4.5, g, 0, 0.2); person(2.2, -3.6, g, -0.6, 0.2); bake(g);
    })();

    /* ---------- 2 Design Studio: drawing room and meeting room ---------- */
    (function () {
      var g = area('studio', 6), w = 10; room(g, w, 5, G, GD, LIGHT); box(0.25, 3.4, 4.6, WALL, 1, 1.9, -5, g);
      [-4.1, -2.2, -0.3].forEach(function (x, i) {
        box(1.6, 0.9, 1.2, WHITE, x, 0.65, -5.4, g); box(1.4, 0.06, 1, GL, x, 1.14, -5.4, g, 0.02).castShadow = false; person(x + 0.1, -4, g, 3.1, 0.2);
        board(g, 1.7, 1.75, x, 3.15, -7.15, function (q, W, H) { var P = [[0.22, 0.3], [0.78, 0.3], [0.5, 0.74]], c = '#6ff0bd'; q.strokeStyle = c; q.lineWidth = 9; if (i) [[0, 1], [0, 2], [1, 2]].forEach(function (e) { q.beginPath(); q.moveTo(P[e[0]][0] * W, P[e[0]][1] * H); q.lineTo(P[e[1]][0] * W, P[e[1]][1] * H); q.stroke(); }); P.forEach(function (p) { q.beginPath(); q.roundRect(p[0] * W - 38, p[1] * H - 28, 76, 56, 10); q.fillStyle = i === 2 ? c : '#0c212b'; q.fill(); q.setLineDash(i ? [] : [12, 14]); q.stroke(); q.setLineDash([]); }); if (i === 2) { q.fillStyle = '#ffb21a'; q.beginPath(); q.arc(W - 40, H - 40, 27, 0, 7); q.fill(); tickMark(q, W - 42, H - 40, 26, '#10222a'); } });
      });
      cyl(1.05, 0.7, 0.7, GD, 3.2, 0.55, -4.9, g); cyl(1.2, 1.2, 0.14, WHITE, 3.2, 0.95, -4.9, g);
      board(g, 2.6, 1.5, 3.15, 3.3, -7.15, function (q, W, H) { q.fillStyle = '#6ff0bd'; q.fillRect(26, 30, 150, 18); q.fillStyle = '#9fb8b5'; [80, 114, 148, 182].forEach(function (y, k) { q.fillRect(26, y, [140, 110, 130, 80][k], 11); }); q.strokeStyle = '#6ff0bd'; q.lineWidth = 8; q.strokeRect(220, 40, 60, 44); q.strokeRect(300, 130, 60, 44); q.beginPath(); q.moveTo(250, 84); q.lineTo(250, 152); q.lineTo(300, 152); q.stroke(); });
      var bub = []; for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + 0.3, x = 3.2 + Math.sin(a) * 1.65, z = -4.9 + Math.cos(a) * 1.65; person(x, z, g, a + 3.14, 0.2); var b = grp(g, x, 2.5, z); box(1.15, 0.7, 0.2, WHITE, 0, 0, 0, b, 0.09); [-0.28, 0, 0.28].forEach(function (d) { ball(0.085, G, d, 0, 0.11, b); }); bake(b); bub.push(b); }
      tick.push(function (t) { bub.forEach(function (b, i) { var k = (t * 0.4 + 5 - i * 2) % 5, on = k < 1.5 ? Math.min(ease(k * 5), ease((1.5 - k) * 5)) : 0; b.scale.setScalar(Math.max(on, 0.001)); }); }); bake(g); 
    })();

    /* ---------- 3 Size and Prioritize: blocks by size, a ranked list with a line ---------- */
    (function () {
      var g = area('size', 5.4), w = 7; room(g, w, 4.4, G, GD, LIGHT);
      [['1', 0.8], ['3', 1.15], ['5', 1.5], ['8', 1.9]].forEach(function (b, i) { var s = b[1], x = [-2.75, -1.75, -0.35, 1.45][i]; box(s, s, s, i % 2 ? G : WHITE, x, 0.2 + s / 2, -4.6, g, 0.1); sign(b[0], s * 0.8, s * 0.7, i % 2 ? '#ffffff' : '#0a6b4a', x, 0.2 + s / 2, -4.6 + s / 2 + 0.02, g, false); });
      board(g, 6, 1.75, 0, 3.05, -7.15, function (q, W, H) { [5, 3, 8, 2].forEach(function (n, k) { var y = 14 + k * 62 + (k > 2 ? 10 : 0); q.fillStyle = k < 3 ? '#1d4a48' : '#17303a'; q.beginPath(); q.roundRect(20, y, W - 40, 50, 10); q.fill(); q.fillStyle = k < 3 ? '#e9fff6' : '#7f9b98'; q.fillRect(100, y + 18, [360, 300, 420, 260][k], 14); q.fillStyle = k < 3 ? '#27d391' : '#48666a'; q.beginPath(); q.roundRect(34, y + 7, 46, 36, 8); q.fill(); q.fillStyle = '#0a1c22'; q.font = '700 30px ' + FONT; q.textAlign = 'center'; q.fillText(String(n), 57, y + 26); }); q.fillStyle = '#ffb21a'; q.fillRect(20, 199, W - 40, 7); });
      // the tag press over the belt
      [-1.6, 1.6].forEach(function (z) { box(0.4, 3.3, 0.4, STEEL, 2.8, 1.65, z, g); }); box(0.9, 0.5, 3.7, G, 2.8, 3.4, 0, g); var pr = grp(g, 2.8, 3, 0); cyl(0.2, 0.2, 1, STEEL, 0, 0, 0, pr, 14); cyl(0.5, 0.5, 0.2, AM, 0, -0.5, 0, pr, 24); bake(pr); tick.push(function () { pr.position.y = 3.1 - near('size') * 0.35; });
      person(-0.2, -2.9, g, 0.4, 0.2); person(3, -3.6, g, -0.5, 0.2); bake(g);
    })();

    /* ---------- 4 Plan: teams and sprints on one wall ---------- */
    (function () {
      var g = area('plan', 5.4), w = 7; room(g, w, 4.4, G, GD, LIGHT);
      box(6.2, 3, 0.14, mat(0x0d2430), 0, 2.5, -7.25, g, 0.05); for (var i = 0; i < 6; i++) { box(0.92, 0.3, 0.08, WHITE, -2.52 + i * 1.008, 3.72, -7.15, g, 0.03); box(0.03, 2.3, 0.05, mat(0x3b5c66), -2.02 + i * 1.008, 2.35, -7.15, g, 0); }
      var bars = [[-2.52, 2, 0], [-0.5, 3, 0], [-2, 3, 1], [1.5, 2, 1], [-1.5, 2, 2], [1, 3, 2]].map(function (b, i) { var L = b[1] * 0.98; var o = live(box(L, 0.42, 0.12, [GL, WHITE, BL][b[2]], b[0] + L / 2 - 0.45, 3.1 - b[2] * 0.62, -7.12, g, 0.05)); o.userData.x = o.position.x; return o; });
      tick.push(function (t) { bars.forEach(function (b, i) { var k = ease(((t * 0.22 + 0.1 - i * 0.07) % 1 + 1) % 1 * 6); b.scale.x = 0.05 + 0.95 * k; }); });
      box(3, 0.7, 1.2, WHITE, 0, 0.55, -4.4, g); [-1.2, 0, 1.2].forEach(function (x, i) { person(x, -5.6, g, 0.2 * i, 0.2); }); person(-1.6, -3, g, 2.9, 0.2);
      [-1.6, 1.6].forEach(function (z) { box(0.4, 3.3, 0.4, STEEL, 2.8, 1.65, z, g); }); box(0.9, 0.5, 3.7, B, 2.8, 3.4, 0, g); bake(g);
    })();

    /* ---------- 5 Development: people and Arceus agents build it together ---------- */
    (function () {
      var g = area('dev', 6), w = 8.8; room(g, w, 5, B, BD, LIGHT);
      [-2.8, 0, 2.8].forEach(function (x, i) { box(2, 0.75, 0.9, WHITE, x, 0.57, -5.8, g); [-0.48, 0.48].forEach(function (d) { box(0.78, 0.55, 0.07, DARK, x + d, 1.32, -5.9, g, 0.02); board(g, 0.68, 0.45, x + d, 1.32, -5.8, function (q, W, H) { ['#8fcfec', '#fff', '#6ff0bd', '#8fcfec'].forEach(function (c, k) { q.fillStyle = c; q.fillRect(10 + (k % 3) * 9, 9 + k * 14, [46, 60, 38, 52][k], 6); }); }); }); bot(B, BL, x - 0.5, -4.5, g, i ? 2.7 : 3.4, i); person(x + 0.65, -4.6, g, 3.2, 0.2); });
      box(5, 1.5, 0.1, mat(0x0c2a39), 0, 3.4, -7.2, g, 0.04); sign('Arceus', 4, 1.05, '#ffffff', 0, 3.42, -7.12, g);
      [-3, 3].forEach(function (x) { [-1.65, 1.65].forEach(function (z) { box(0.35, 3.9, 0.35, WHITE, x, 1.95, z, g); }); box(0.5, 0.45, 3.9, B, x, 4, 0, g); }); box(6.4, 0.4, 0.5, B, 0, 4, -1.6, g); box(6.4, 0.4, 0.5, B, 0, 4, 1.6, g);
      [-1.2, 1.2].forEach(function (x, i) { var h = grp(g, x, 3.9, 0); box(0.9, 0.4, 3.4, DARK, 0, 0.05, 0, h); box(0.28, 1.2, 0.28, STEEL, 0, -0.6, 0, h); box(0.6, 0.3, 0.6, B, 0, -1.25, 0, h); bake(h); var sp = live(mesh(new T.IcosahedronGeometry(0.2, 0), glow(0xffd257, 1.6, 4), 0, -1.55, 0, h)); sp.castShadow = false; tick.push(function (t) { var n = near('dev'); h.position.x = x + Math.sin(t * 0.9 + i * 2) * 0.6; h.position.y = 4 - n * 0.2; sp.scale.setScalar(n > 0.2 ? 0.5 + Math.abs(Math.sin(t * 23 + i)) * 1.2 : 0.001); }); });
      bake(g);
    })();

    /* ---------- 6 QE and UAT: a test tunnel, with bays ready for tools ---------- */
    (function () {
      var g = area('qe', 5.8), w = 8.6; room(g, w, 4.8, B, BD, LIGHT); var plus = glow(0x7cc6ea, 0.4, 1.3);
      [-2.7, 0].forEach(function (x, n) { board(g, 2.3, 2.1, x, 2.8, -7.15, function (q, W, H) { q.fillStyle = '#fff'; q.font = '700 76px ' + FONT; q.textAlign = 'left'; q.fillText(n ? 'UAT' : 'QE', 28, 56); [0, 1, 2].forEach(function (k) { var y = 138 + k * 70; tickMark(q, 52, y, 30, '#2fe09a'); q.fillStyle = '#b0dcee'; q.fillRect(100, y - 8, [180, 140, 190][k], 15); }); }); box(1.7, 0.75, 0.9, WHITE, x, 0.57, -5.4, g); });
      [2.7].forEach(function (x) { for (var i = 0; i < 4; i++) { [-5.9, -3.7].forEach(function (z) { box(0.36, 0.05, 0.1, plus, x - 0.9 + i * 0.6, 0.24, z, g, 0); }); [-1.1, 1.1].forEach(function (q) { box(0.1, 0.05, 0.34, plus, x + q, 0.24, -5.7 + i * 0.6, g, 0); }); } box(0.9, 0.18, 0.18, plus, x, 0.9, -4.8, g, 0.04); box(0.18, 0.9, 0.18, plus, x, 0.9, -4.8, g, 0.04); });
      var pane = new T.MeshStandardMaterial({ color: 0xc4e6f4, transparent: true, opacity: 0.28, roughness: 0.1 });
      var tn = new T.Group(); tn.position.x = 1.9; g.add(tn);
      [-1.6, 1.6].forEach(function (z) { [-1.8, 1.8].forEach(function (x) { box(0.4, 3.6, 0.4, B, x, 1.8, z, tn); }); box(4, 0.7, 0.4, B, 0, 0.4, z, tn); var p = box(3.3, 2.3, 0.05, pane, 0, 2, z, tn, 0); p.castShadow = false; }); box(4.2, 0.5, 3.8, WHITE, 0, 3.8, 0, tn);
      var ok = live(ball(0.34, glow(0x2fd08c, 0.8, 2.2), 0, 4.35, 0, tn)), bm = new T.Mesh(new T.PlaneGeometry(2.5, 2.6), new T.MeshBasicMaterial({ color: 0x7cc6ea, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false })); bm.rotation.y = Math.PI / 2; bm.position.y = 2; live(bm); tn.add(bm);
      tick.push(function (t) { var n = near('qe'); bm.position.x = Math.sin(t * 2.6) * 1.6; bm.material.opacity = 0.16 + n * 0.4; ok.scale.setScalar(1 + n * 0.5); }); 
      person(-3, -2.4, g, 0.6, 0.2); person(3, -2.4, g, -0.6, 0.2); bake(g);
    })();

    /* ---------- 7 Release: agents, lights and a barrier ---------- */
    (function () {
      var g = area('release', 5.6), w = 7.4; room(g, w, 4.6, B, BD, LIGHT);
      box(4.6, 0.95, 1, WHITE, 0, 0.67, -5.9, g); box(4.2, 0.08, 0.7, BL, 0, 1.18, -5.9, g, 0.02).castShadow = false; board(g, 6, 1.7, 0, 3.05, -7.15, function (q, W, H) { ['Check', 'Approve', 'Deploy'].forEach(function (n, k) { var x = 24 + k * 292; q.fillStyle = k < 2 ? '#1fc98a' : '#2a86b8'; q.beginPath(); q.roundRect(x, 78, 250, 100, 20); q.fill(); q.fillStyle = k < 2 ? '#06231a' : '#fff'; q.font = '700 50px ' + FONT; q.textAlign = 'center'; q.fillText(n, x + 125, 130, 230); if (k < 2) { q.strokeStyle = '#fff'; q.lineWidth = 9; q.beginPath(); q.moveTo(x + 258, 128); q.lineTo(x + 284, 128); q.stroke(); } }); });
      var i;
      bot(B, GL, -1.4, -4.4, g, 0.3, 5); bot(B, GL, 1.4, -4.4, g, -0.3, 7);
      box(0.9, 1.6, 0.8, B, 2.9, 0.8, 1.95, g); var bar = grp(g, 2.9, 1.6, 1.95); for (i = 0; i < 6; i++) box(0.2, 0.22, 0.6, i % 2 ? WHITE : mat(0xff5a4d), 0, 0, -0.45 - i * 0.6, bar, 0.02); bake(bar);
      box(0.28, 4.4, 0.28, STEEL, 3.5, 2.2, -1.9, g); box(0.9, 2.4, 0.6, DARK, 3.5, 4.2, -1.9, g); var L = [0xff5a4d, AMBER, 0x2fd08c].map(function (k, i) { var m = new T.MeshStandardMaterial({ color: k, emissive: k }); live(ball(0.28, m, 3.5, 4.9 - i * 0.7, -1.6, g)); return m; });
      tick.push(function () { var n = near('release'), go = n > 0.6; bar.rotation.x = n * 1.35; L[0].emissiveIntensity = n < 0.15 ? 1.6 : 0.05; L[1].emissiveIntensity = n >= 0.15 && !go ? 1.6 : 0.05; L[2].emissiveIntensity = go ? 2 : 0.05; }); bake(g);
    })();

    /* ---------- Entry and PROD: the same gate at both ends of the line ---------- */
    function gate(id, text, out) { // out: 1 when the outside is ahead, -1 when it is behind
      var g = area(id, 8, 0, 7), veilC = 0xfff0c0, gold = glow(0xffd36b, 0.9, 2.6), shell = mat(0xf8faf9);
      [-1, 1].forEach(function (s) { box(1.9, 6.6, 1.1, shell, 0, 3.3, s * 2.5, g, 0.2); }); box(1.9, 2.6, 6.1, shell, 0, 5.6, 0, g, 0.2); box(2.3, 0.4, 6.6, gold, 0, 7.05, 0, g, 0.12);
      [1.01, -1.01].forEach(function (x) { [-1.85, 1.85].forEach(function (z) { box(0.16, 4, 0.2, gold, x, 2.1, z, g, 0.03); }); box(0.16, 0.2, 3.9, gold, x, 4.15, 0, g, 0.03); });
      var veil = new T.MeshBasicMaterial({ color: veilC, transparent: true, opacity: 0.7, side: T.DoubleSide, depthWrite: false, toneMapped: false }), v = new T.Mesh(new T.PlaneGeometry(3.6, 3.7), veil); v.rotation.y = Math.PI / 2; v.position.set(0.1 * out, 2.2, 0); live(v); g.add(v);
      var doors = [-1, 1].map(function (s) { var d = live(box(0.18, 3.5, 1.8, mat(0x24505c), 0.7 * out, 2.2, s * 0.9, g, 0.05)); return [d, s]; });
      var s1 = sign(text, 4.9, 1.75, '#0b3b2c', 0.98 * out, 5.55, 0, g); s1.rotation.y = out * Math.PI / 2; var s2 = sign(text, 4.9, 1.75, '#0b3b2c', -0.98 * out, 5.55, 0, g); s2.rotation.y = -out * Math.PI / 2;
      var rays = [0, 1, 2].map(function (i) { var m = new T.MeshBasicMaterial({ color: veilC, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }), r = new T.Mesh(new T.PlaneGeometry(7, 3.4), m); r.rotation.x = -Math.PI / 2; r.position.set(4.5 * out, 0.66 + i * 0.01, 0); r.scale.y = 1 - i * 0.25; live(r); g.add(r); return m; });
      tick.push(function () { var n = 0, D = AREAS[id].d + 0.7 * out; boxes().forEach(function (b) { n = Math.max(n, 1 - Math.abs(b.userData.d - D) / 4.2); }); n = ease(n * 1.5); doors.forEach(function (d) { d[0].position.z = d[1] * (0.9 + n * 1.55); }); veil.opacity = 0.45 + n * 0.45; rays.forEach(function (m) { m.opacity = n * 0.16; }); });
      bake(g); g.scale.setScalar(0.84); g.userData.k = 0.84; var q = toWorld(id, 5 * out, 3.5, 1); lamp(q[0], q[1], q[2], 0xffd27a, 1.5); return gold;
    }
    gate('start', 'ENTRY', -1);
    // outside Entry: where a product owner has the idea
    (function () {
      var e = beltAt(0, {}), w = new T.Group(); w.position.set(e.x + 1.2, 0, e.z + 0.6); w.rotation.y = 0.2; world.add(w); groups.idea = w;
      cyl(5.6, 5.6, 0.9, mat(0x8fcbae), 0, -0.47, 0, w, 72); cyl(5.4, 4.8, 0.7, mat(0x7b6a5b), 0, -1.25, 0, w, 72);
      box(2.6, 0.9, 1, mat(0xc9a77c), 2.4, 0.45, 0.6, w); box(0.8, 0.06, 1, WHITE, 2, 0.93, 0.6, w, 0.01); box(0.9, 0.6, 0.07, DARK, 2.9, 1.25, 0.4, w, 0.02); person(2.4, -0.6, w); person(3.7, 1.9, w, -2.4);
      var b = grp(w, 2.4, 3, -0.6), bulb = glow(AMBER, 1.1, 2.4); ball(0.62, bulb, 0, 0, 0, b); cyl(0.3, 0.22, 0.42, STEEL, 0, -0.72, 0, b, 16); bake(b); tick.push(function (t) { b.position.y = 3 + Math.sin(t * 1.8) * 0.12; b.scale.setScalar(1 + Math.sin(t * 3.6) * 0.03); }); bake(w);
    })();
    (function () {
      var gold = gate('prod', 'PROD', 1);
      // outside: a small shop that uses what was built
      var e = beltAt(LEN, {}), w = new T.Group(); w.position.set(e.x - 1.2, 0, e.z + 0.6); w.rotation.y = -0.2; world.add(w); groups.shop = w;
      cyl(5.6, 5.6, 0.9, mat(0x8fcbae), 0, -0.47, 0, w, 72); cyl(5.4, 4.8, 0.7, mat(0x7b6a5b), 0, -1.25, 0, w, 72);
      function pay(tx, h) { return em(paint(128, Math.round(128 * h), function (q, W, H) { q.fillStyle = '#f4f9f7'; q.fillRect(0, 0, W, H); if (tx === 'tap') { q.fillStyle = '#0f9d6c'; q.fillRect(0, 0, W, H); q.strokeStyle = '#fff'; q.lineWidth = 9; q.lineCap = 'round'; [18, 34, 50].forEach(function (R) { q.beginPath(); q.arc(W * 0.34, H * 0.5, R, -0.8, 0.8); q.stroke(); }); } else { q.fillStyle = '#b7c7c2'; q.fillRect(12, 12, W * 0.5, 10); q.fillRect(12, 30, W * 0.72, 8); q.fillRect(12, 45, W * 0.6, 8); q.fillStyle = '#2478a8'; q.beginPath(); q.roundRect(12, H - 38, W - 24, 28, 8); q.fill(); q.fillStyle = '#fff'; q.font = '700 21px ' + FONT; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('Pay', W / 2, H - 23); } }), 0.45, 0.95); }
      // in store: a shop counter with a tap reader
      var sh = new T.Group(); sh.position.set(-3.5, 0, -1.5); w.add(sh); box(3, 2.4, 1.5, WHITE, 0, 1.2, 0, sh); box(3.2, 0.26, 1.8, G, 0, 2.5, 0, sh); for (var i = 0; i < 5; i++) box(0.6, 0.08, 0.9, i % 2 ? WHITE : G, -1.2 + i * 0.6, 2.05, 1, sh, 0.02).rotation.x = 0.4;
      box(1.5, 0.95, 0.7, mat(0xc9a77c), 0, 0.48, 2, sh); var rd = new T.Group(); rd.position.set(0, 0.95, 2); rd.rotation.x = -0.35; sh.add(rd); box(0.78, 1.15, 0.2, mat(0x1a2a31), 0, 0.6, 0, rd, 0.09); mesh(new T.PlaneGeometry(0.64, 0.92), pay('tap', 1.44), 0, 0.62, 0.105, rd).castShadow = false; person(-1.1, 2.9, sh, 2.6);
      // online: a laptop. in an app: a phone
      var lp = new T.Group(); lp.position.set(-0.7, 0, 2.6); lp.rotation.y = 0.12; w.add(lp); box(2.3, 0.7, 1.3, WHITE, 0, 0.35, 0, lp); box(2, 0.1, 1.1, STEEL, 0, 0.76, 0.05, lp, 0.03); var sc2 = new T.Group(); sc2.position.set(0, 0.8, -0.45); sc2.rotation.x = -0.2; lp.add(sc2); box(2, 1.32, 0.09, mat(0x1a2a31), 0, 0.68, 0, sc2, 0.04); mesh(new T.PlaneGeometry(1.84, 1.16), pay('web', 0.63), 0, 0.69, 0.05, sc2).castShadow = false;
      var ph = new T.Group(); ph.position.set(2.7, 0, 2.2); ph.rotation.y = -0.1; w.add(ph); cyl(0.75, 0.85, 0.5, WHITE, 0, 0.25, 0, ph); var pb = new T.Group(); pb.position.set(0, 0.5, 0); pb.rotation.x = -0.16; ph.add(pb); box(1.05, 1.95, 0.14, mat(0x1a2a31), 0, 0.98, 0, pb, 0.07); mesh(new T.PlaneGeometry(0.92, 1.76), pay('app', 1.9), 0, 0.98, 0.075, pb).castShadow = false;
      // the live API feeds all three
      var hub = [1.1, -0.3], ends = [[-3.4, 0.9], [-0.7, 1.7], [2.6, 1.3]], dots = ends.map(function (q) { var L = Math.hypot(q[0] - hub[0], q[1] - hub[1]), o = box(L, 0.05, 0.16, gold, (hub[0] + q[0]) / 2, 0.02, (hub[1] + q[1]) / 2, w, 0); o.rotation.y = Math.atan2(-(q[1] - hub[1]), q[0] - hub[0]); o.castShadow = false; var d = live(ball(0.2, gold, 0, 0.2, 0, w)); d.castShadow = false; return d; });
      bake(w); tick.push(function (t) { dots.forEach(function (d, i) { var u = (t * 0.55 + i * 0.12) % 1; d.position.set(hub[0] + (ends[i][0] - hub[0]) * u, 0.16, hub[1] + (ends[i][1] - hub[1]) * u); }); });
    })();

    /* ---------- the ways back: a question returns to Entry, a defect returns to Development ---------- */
    function wayBack(a, b, bulge, c, word, make, at, off) {
      var m = glow(c, 0.5, 1.3), q = new T.QuadraticBezierCurve3(new T.Vector3(a[0], 0.07, a[2]), new T.Vector3((a[0] + b[0]) / 2 + bulge[0], 0.07, (a[2] + b[2]) / 2 + bulge[1]), new T.Vector3(b[0], 0.07, b[2])), n = Math.max(5, Math.round(q.getLength() / 0.85)), i;
      for (i = 0; i < n; i++) { var p = q.getPoint((i + 0.4) / n), t = q.getTangent((i + 0.4) / n), last = i === n - 1, o = last ? mesh(new T.ConeGeometry(0.42, 0.8, 3), m, p.x, 0.09, p.z, ground) : box(0.46, 0.05, 0.18, m, p.x, 0.06, p.z, ground, 0); if (last) { o.rotation.set(Math.PI / 2, 0, 0); o.rotation.order = 'YXZ'; o.rotation.y = Math.atan2(t.x, t.z); o.scale.z = 0.12; } else o.rotation.y = Math.atan2(-t.z, t.x); o.castShadow = false; }
      var s = sign(word, 5.4, 1.7, '#ffffff', q.getPoint(0.5).x + at[0], 0.09, q.getPoint(0.5).z + at[1], ground); s.rotation.x = -Math.PI / 2; tick.push(function () { s.material.color.setHex(c === 0xf0a014 ? 0x8a5200 : 0xb0331f).lerp(cA.setHex(c === 0xf0a014 ? 0xffd070 : 0xffa294), night); });
      var x = make(); world.add(x); tick.push(function (t) { var u = ((t + off) % 11) / 3.4; x.visible = u < 1 && !ride; if (u < 1) { var p = q.getPoint(ease(u)); x.position.set(p.x, 0.1 + Math.abs(Math.sin(u * 12)) * 0.25, p.z); x.scale.setScalar(0.72 * Math.min(1, u * 8, (1 - u) * 8) + 0.001); } });
    }
    wayBack(toWorld('intake', 1, 0, 2.2), toWorld('start', 2.4, 0, 3.4), [2.6, 0.6], 0xf0a014, 'Questions', function () { var b = makeBox(); setLevel(b, 0); return b; }, [3.4, 0.3], 4);
    wayBack(toWorld('qe', 0, 0, 2.4), toWorld('dev', 0.6, 0, 2.4), [-2.4, 1.6], 0xff6a55, 'Fixes', function () { var b = makeBox(); setLevel(b, 5); return b; }, [-1, 3.1], 9);

    /* ---------- Reports: in the plaza, looking at the whole floor ---------- */
    (function () {
      var g = new T.Group(); g.position.set(0, 0, 8); world.add(g); groups.reports = g; frames.reports = { x: 0, z: 8, a: 0 }; pad('reports', 0, 8, 0, 9.4, 4.6, 0, 4, READY);
      cyl(4.6, 4.8, 0.25, WHITE, 0, 0.12, 0, g, 64).scale.z = 0.5;
      [-1, 1].forEach(function (k) {
        var st = new T.Group(); st.position.set(k * 2.05, 0.2, 0); st.rotation.y = k * -0.14; g.add(st); [-1.1, 1.1].forEach(function (x) { box(0.14, 1.5, 0.14, STEEL, x, 0.7, -0.15, st, 0.03); }); box(3.1, 0.14, 0.9, STONE, 0, 0.1, -0.1, st, 0.04);
        board(st, 3.3, 2.5, 0, 2.5, 0, function (q, W, H) {
          q.fillStyle = '#fff'; q.textAlign = 'left'; q.font = '700 74px ' + FONT; q.fillText(k < 0 ? 'WSR' : 'DA Reports', 30, 56);
          if (k < 0) [0.35, 0.5, 0.42, 0.68, 0.9].forEach(function (v, n) { q.fillStyle = n === 4 ? '#ffc35a' : '#27d391'; q.beginPath(); q.roundRect(34 + n * 88, H - 26 - v * 220, 62, v * 220, 8); q.fill(); });
          else { q.strokeStyle = '#31525d'; q.lineWidth = 5; [150, 220, 290].forEach(function (y) { q.beginPath(); q.moveTo(30, y); q.lineTo(W - 30, y); q.stroke(); }); q.strokeStyle = '#74c0e6'; q.lineWidth = 14; q.beginPath(); [[36, 300], [130, 246], [220, 266], [330, 186], [450, 142]].forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); q.fillStyle = '#ffc35a'; q.beginPath(); q.arc(450, 142, 18, 0, 7); q.fill(); }
        }, 0.5);
      });
      person(-0.6, 1.7, g, 2.7, 0.2); person(0.5, 1.8, g, 3.5, 0.2); bake(g);
    })();
    bake(ground);
    lamp(-21, 5, 7, 0x9ff0d0, 0.8); lamp(-14, 5, -3, 0x9ff0d0, 0.7); lamp(14, 5, -3, 0xa2d4ec, 0.8); lamp(21, 5, 7, 0xa2d4ec, 0.8);

    /* ---------- where labels float and how the camera looks ---------- */
    var VIEWS = { home: { t: [0, 2.4, 3], yaw: 0, pitch: 0.5, dist: 110 } }, LABEL = {}, SUB = {};
    STOPS.forEach(function (id) { var a = AREAS[id], f = frames[id]; VIEWS[id] = { t: toWorld(id, 0, 2, -3), yaw: f.a * 0.8 + (id === 'intake' ? 0.12 : -0.3), pitch: 0.34, dist: a.w > 9.5 ? 27 : 23 }; LABEL[id] = toWorld(id, 0, id === 'prod' ? 8.4 : id === 'studio' ? 6.7 : 6.2, id === 'prod' ? 0 : -6); });
    VIEWS.prod = { t: toWorld('prod', 6, 1.8, 1.4), yaw: 0.08, pitch: 0.36, dist: 31 };
    VIEWS.pi = { t: [0, 11, -12], yaw: -0.12, pitch: 0.14, dist: 52 }; VIEWS.catalog = { t: [-9, 8, -11], yaw: 0.4, pitch: 0.12, dist: 21 }; VIEWS.showcase = { t: [9, 8, -11], yaw: -0.4, pitch: 0.12, dist: 21 }; VIEWS.reports = { t: [0, 1.4, 8], yaw: 0.2, pitch: 0.34, dist: 22 };
    delete LABEL.prod; VIEWS.start = { t: toWorld('start', -5, 2.2, 1.4), yaw: -0.12, pitch: 0.34, dist: 36 }; LABEL.reports = [0, 4.5, 8];
    SUB = { 'studio:portal': toWorld('studio', -2.2, 4.1, -4.6), 'studio:meetings': toWorld('studio', 3.2, 4.1, -4.6), 'dev:arceus': toWorld('dev', 0, 2.9, -4.4), 'qe:soon': toWorld('qe', 0, 2.6, -5.6), 'release:agents': toWorld('release', 0, 2.8, -4.4), 'reports:wsr': [-2.05, 4.6, 8], 'reports:da': [2.05, 4.6, 8] };

    /* ---------- frame ---------- */
    var H0 = VIEWS.home, yaw = 0, pitch = 0.5, dist = 98, tgt = new T.Vector3().fromArray(H0.t), focus = null, dragYaw = 0, dragPitch = 0, px = 0, py = 0, offX = 0, offY = 0;
    var W = 1, H = 1, ride = null, hover = null, dead = false, last = performance.now(), time = 0, intro = reduced ? 9 : 0, raf = 0, slow = 0, ratio = Math.min(window.devicePixelRatio || 1, 1.75), seen = true, count = 0;
    var cA = new T.Color(), tA = new T.Vector3(), vA = new T.Vector3();
    function resize() { var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; W = w; H = h; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); cam.aspect = w / h; }
    var ro = new ResizeObserver(resize); ro.observe(root); resize();
    var io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }); io.observe(root);
    // Home view: steps back until the flag, both green circles and a gap above the bottom bar all fit
    var fitted = { key: '' };
    function fit(v, d, oy) {
      var key = W + 'x' + H; if (fitted.key === key) return fitted; var bar = H - (W < 760 ? 72 : 92) - 24, half = Math.tan(cam.fov * Math.PI / 360), sp = Math.sin(v.pitch), cp = Math.cos(v.pitch), pts = [], low, high, wide;
      [groups.idea, groups.shop].forEach(function (g) { for (var a = 0; a < 6.28; a += 0.26) [[5.6, -0.92], [4.8, -1.6]].forEach(function (q) { pts.push([g.position.x + Math.cos(a) * q[0], q[1], g.position.z + Math.sin(a) * q[0]]); }); }); pts.push([0, 23.4, -17.1]);
      for (var n = 0; n < 200; n++, d *= 1.01) {
        low = -1e9; high = 1e9; wide = 0;
        pts.forEach(function (p) { var x = p[0] - v.t[0], y = p[1] - v.t[1] - sp * d, z = p[2] - v.t[2] - cp * d, dep = -y * sp - z * cp, sy = (1 - (y * cp - z * sp) / dep / half) / 2 * H; low = Math.max(low, sy); high = Math.min(high, sy); wide = Math.max(wide, Math.abs(x) / dep / half / 2 * H); });
        if (low - high <= bar - 14 && wide <= W / 2 - 6) break;
      }
      return fitted = { key: key, d: d, oy: Math.max(oy, (low - bar) / H) };
    }
    function frame(now) {
      if (dead) return; raf = requestAnimationFrame(frame); var real = (now - last) / 1000, dt = Math.min(real, 0.05); last = now; if (document.hidden || !seen) return;
      if (intro < 3) intro += Math.min(real, 0.4) - dt;
      // on a slow machine: fewer pixels, and shadows refreshed less often
      slow += ((real > 0.034 ? 1 : 0) - slow) * 0.03; if (slow > 0.7 && ratio > 1 && intro > 4) { ratio = 1; resize(); } renderer.shadowMap.autoUpdate = slow < 0.7 || count++ % 4 === 0;
      step(dt);
    }
    function place(b, dt) {
      var u = b.userData, d = u.d; beltAt(d, tmp); var n = 0; STOPS.forEach(function (id) { if (d >= stopAt(id)) n++; }); setLevel(b, n); u.pop += dt; if (u.at < AREAS.start.d && d >= AREAS.start.d && d < AREAS.intake.d && (!ride || b === hero)) pulse(0); u.at = d;
      var e = Math.min(ease(d / 1.6), ease((LEN - d) / 1.6)), s = u.pop < 0.5 ? 1 + Math.sin(u.pop / 0.5 * Math.PI) * 0.25 : 1; b.position.set(tmp.x, 0.62, tmp.z); b.rotation.y = tmp.a * 0.8; b.scale.setScalar(Math.max(e * s * (b === hero ? 1.25 : 1.1), 0.001));
      b.visible = b === hero || !ride; // on the ride, one requirement has the floor to itself
    }
    function rideStep(dt) {
      if (!ride.paused && !ride.done) {
        if (ride.wait > 0) { ride.wait -= dt; if (ride.wait <= 0) ride.n++; }
        else { var g = goal(); ride.d += Math.min(reduced ? 999 : 7.4 * dt * clamp((g - ride.d) * 0.45 + 0.12, 0, 1), g - ride.d); if (g - ride.d < 0.04) { ride.d = g + 0.001; if (ride.n === 8) ride.done = true; else ride.wait = 4.4; opts.onRide(ride.n); } }
      }
      hero.userData.d = ride.d; place(hero, dt);
    }
    function goal() { return ride.n === 0 ? AREAS.start.d - 2.2 : ride.n === 8 ? LEN - 2.6 : stopAt(STOPS[ride.n - 1]); }
    function step(dt) {
      intro += dt; if (!reduced) time += dt; else if (!time) time = 3.2; night += (nightTo - night) * (reduced ? 1 : 1 - Math.exp(-dt * 2.5));
      var mv = reduced ? 0 : SPEED * dt; beltMove = (beltMove + mv) % LEN; flow.forEach(function (b) { b.userData.d = (b.userData.d + mv) % LEN; place(b, dt); }); if (ride) rideStep(dt); tick.forEach(function (f) { f(time, dt); });
      hemi.intensity = 0.85 - night * 0.6; hemi.color.setHex(0xffffff).lerp(cA.setHex(0x6f93c8), night); sun.intensity = 2.9 - night * 2.45; sun.color.setHex(0xfff0d9).lerp(cA.setHex(0xa2d4ec), night); scene.environmentIntensity = 0.3 - night * 0.22; renderer.toneMappingExposure = 0.98 + night * 0.12;
      floorMat.color.setHex(0xdde6e2).lerp(cA.setHex(0x5f7780), night); edgeMat.color.setHex(0xa9bdb5).lerp(cA.setHex(0x2f454d), night);
      glows.forEach(function (g) { g[0].emissiveIntensity = g[1] + (g[2] - g[1]) * night; }); lamps.forEach(function (l) { l.intensity = night * 95 * l.userData.k; });
      Object.keys(pads).forEach(function (id) { var on = id === hover || id === focus, m = pads[id]; m.opacity += ((on ? 0.62 : 0.13) - m.opacity) * 0.15; m.emissiveIntensity = night * 0.5; });
      ['idea', 'start'].concat(STOPS.slice(0, 4), 'pi', 'catalog', 'showcase', STOPS.slice(4), 'shop', 'reports').forEach(function (id, i) { var s = backOut((intro - 0.25 - i * 0.12) / 0.8); var kk = groups[id].userData.k || 1; groups[id].scale.y = Math.max(s * kk, 0.001); groups[id].visible = s > 0.01; });
      // the side boards rise out of the way of the rooms behind them
      [['catalog', 'plan'], ['showcase', 'dev']].forEach(function (q) { var up = focus === q[1] || (ride && Math.abs(ride.d - AREAS[q[1]].d) < 9), g = groups[q[0]]; g.position.y += ((up ? 10 : 1.7) - g.position.y) * (reduced ? 1 : 1 - Math.exp(-dt * 3)); });
      var v = VIEWS[focus || 'home'], nar = W < 760, small = W < 1180 || H < 700, k = reduced ? 1 : 1 - Math.exp(-dt * (ride ? 2.6 : 2.5)), ta = tA.fromArray(v.t), ty = v.yaw, tp = v.pitch, td = v.dist, ox = 0, oy = 0, asp = W / H;
      if (ride) {
        { beltAt(ride.d, tmp); var c = ease((ride.d - AREAS.release.d - 3) / 6), c0 = 1 - ease((ride.d - AREAS.start.d - 1) / 5.5); ta.set(tmp.x - Math.sin(tmp.a) * 1.8, 1.9, tmp.z - Math.cos(tmp.a) * 1.8); ty = tmp.a * 0.66 * (1 - c) * (1 - c0) + 0.1 * c - 0.1 * c0; tp = 0.33; td = 30 + (c + c0) * 3; }
        oy = nar ? 0.14 : 0.1; td *= Math.max(1, 1.15 / asp);
      } else if (focus) { ox = nar ? 0 : 0.13; oy = nar ? 0.2 : 0.02; td *= Math.max(1, (nar ? 0.95 : 1.25) / asp); }
      else { td *= Math.max(1, (nar ? 1.66 : 1.72) / asp); oy = nar ? 0.02 : small ? -0.04 : -0.012; var ft = fit(v, td, oy); td = ft.d; oy = ft.oy; if (intro < 3 && !reduced) { td *= 1 + 0.3 * (1 - ease(intro / 3)); ty += 0.5 * (1 - ease(intro / 3)); } }
      yaw += (ty + dragYaw + px * 0.05 - yaw) * k; pitch += (clamp(tp + dragPitch + py * 0.02, 0.08, 1.3) - pitch) * k; dist += (td - dist) * k; tgt.lerp(ta, k); offX += (ox - offX) * k; offY += (oy - offY) * k;
      cam.position.set(tgt.x + Math.sin(yaw) * Math.cos(pitch) * dist, tgt.y + Math.sin(pitch) * dist, tgt.z + Math.cos(yaw) * Math.cos(pitch) * dist); cam.lookAt(tgt); cam.setViewOffset(W, H, offX * W, offY * H, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      renderer.render(scene, cam); labels();
    }
    function labels() {
      root.querySelectorAll('[data-label]').forEach(function (el) {
        var id = el.getAttribute('data-label'), sub = SUB[id], p = sub || LABEL[id], show = sub ? !ride && focus === id.split(':')[0] : p && !focus && !ride && intro > 2.2; if (!p) { el.style.visibility = 'hidden'; return; }
        vA.fromArray(p).project(cam); el.style.transform = 'translate(' + ((vA.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - vA.y) / 2 * H).toFixed(1) + 'px) translate(-50%,-100%)'; el.style.opacity = show ? 1 : 0; el.style.visibility = show ? 'visible' : 'hidden'; if (!sub) el.setAttribute('data-hot', hover === id ? '1' : '0');
      });
    }

    /* ---------- pointer ---------- */
    var ray = new T.Raycaster(), mouse = new T.Vector2(), down = null;
    function hit(e) { var r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(mouse, cam); var h = ray.intersectObjects(picks)[0]; return h ? h.object.userData.id : null; }
    function mv1(e) { var r = canvas.getBoundingClientRect(); px = reduced ? 0 : (e.clientX - r.left) / r.width * 2 - 1; py = reduced ? 0 : (e.clientY - r.top) / r.height * 2 - 1; if (down) { dragYaw = clamp(down.y - (e.clientX - down.cx) * 0.004, -0.8, 0.8); dragPitch = clamp(down.p + (e.clientY - down.cy) * 0.004, -0.35, 0.6); if (Math.abs(e.clientX - down.cx) + Math.abs(e.clientY - down.cy) > 6) down.moved = true; } else if (!ride) { hover = hit(e); canvas.style.cursor = hover ? 'pointer' : 'grab'; } }
    function pd(e) { down = { cx: e.clientX, cy: e.clientY, y: dragYaw, p: dragPitch }; canvas.style.cursor = 'grabbing'; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } }
    function pu(e) { var d = down; down = null; canvas.style.cursor = 'grab'; if (d && !d.moved && !ride) { var id = hit(e); if (id) opts.onPick(id); } }
    function pl() { hover = null; down = null; px = py = 0; }
    canvas.addEventListener('pointermove', mv1); canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointerup', pu); canvas.addEventListener('pointerleave', pl); canvas.addEventListener('pointercancel', pl);
    raf = requestAnimationFrame(frame);

    return {
      focus: function (id) { focus = id; dragYaw = dragPitch = 0; hover = null; },
      hover: function (id) { hover = id; },
      ride: function (on) { dragYaw = dragPitch = 0; focus = null; if (on) { ride = { d: 0.4, n: 0, wait: 0, paused: false }; hero.userData.level = -1; hero.userData.at = 0; hero.visible = true; lines.forEach(function (l) { l.u = 9; }); mine = -1; stamp++; opts.onRide(0); } else { if (ride) { mine = null; stamp++; } ride = null; hero.visible = false; } },
      pause: function (p) { if (ride) ride.paused = p; },
      skip: function () { if (!ride || ride.done) return; ride.paused = false; if (ride.wait > 0) { ride.wait = 0; ride.n++; } else { var g = goal(); ride.d = g - ride.d > 1.4 ? g - 1.3 : Math.max(g, ride.d); } },
      night: function (n) { nightTo = n ? 1 : 0; }, reduce: function (r) { reduced = r; if (r) { intro = 9; px = py = 0; } }, step: step,
      destroy: function () { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose(); }
    };
  }
  window.BuildFactoryScene = { create: create };
})();
