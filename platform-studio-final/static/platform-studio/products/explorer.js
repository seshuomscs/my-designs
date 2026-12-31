/* Product Studio: a plain website. No libraries, no moving parts.  PSProducts.mount(element, { base, back, go }) gives { open(id), close(), destroy() }
   Addresses: #products, #products/all, #products/<product>, #products/stories, #products/story-<story> */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${window.PSIcons[n] || ''}"/></svg>`;
  // the six groups, most important first: headline, plain name, one sentence
  const G6 = [
    ['meet', 'Meet every customer', 'Ways to accept', 'Take a payment online, in store, by link or over the phone.'],
    ['pay', 'Everyone pays differently', 'Ways to pay', 'Cards, wallets, bank payments and pay later, in the places customers expect them.'],
    ['sale', 'Every sale is different', 'Handling the payment', 'Hold it, raise it, split it, charge it or send it back.'],
    ['guard', 'Guard every moment', 'Security and fraud', 'Check who is paying, spot the thief and answer disputes.'],
    ['keep', 'Keep them coming back', 'Saved cards and repeat payments', 'Remember the customer safely, and bill again without asking.'],
    ['run', 'See it all, run it with confidence', 'Reports and setup', 'Bring a business on board, then see every payment and deposit.']
  ];
  // the few products named under each group on the front page
  const PICK = { meet: ['checkout', 'online', 'store', 'link'], pay: ['visa', 'apple', 'pbb', 'klarna'], sale: ['hold', 'raise', 'split', 'refund'], guard: ['fraud', 'tds', 'encrypt', 'dispute'], keep: ['saved', 'recurring', 'updater', 'ntoken'], run: ['reports', 'notify', 'onboard', 'screen'] };
  const KINDS = [['Card', 'Cards'], ['Wallet', 'Wallets'], ['Bank', 'Bank'], ['Pay later', 'Pay later']];
  const HOW = [['', 'All'], ['e', 'Ecomm'], ['r', 'Retail'], ['o', 'Omni']];
  const finger = '<svg class="fin" viewBox="0 0 24 24" fill="none" stroke="#1170cf" stroke-width="1.300" stroke-linecap="round" aria-hidden="true"><path d="M18.900 7a8 8 0 0 1 1.100 5v1a6 6 0 0 0 .8 3M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6M12 11v2a14 14 0 0 0 2.500 8M8 15a18 18 0 0 0 1.800 6M4.900 19a22 22 0 0 1-.9-7v-1a8 8 0 0 1 12-6.950"/></svg>';
  const row = (w, a) => `<div class="mr"><span>${esc(w)}</span><b>${esc(a)}</b></div>`;

  function mount(root, o) {
    o = o || {}; const base = o.base || '', data = window.PSProductsData, T = data.stories;
    const A = G6.flatMap(g => data.groups.find(x => x.id === g[0]).items.map(p => Object.assign({ g }, p))), by = id => A.find(p => p.id === id), of = g => A.filter(p => p.g[0] === g);
    const go = o.go || (id => { const h = '#products' + (id ? '/' + id : ''); if (location.hash === h) show(id); else location.hash = h; }), to = id => `href="#products${id ? '/' + id : ''}" data-go="${id}"`;
    const S = { how: '', reg: '', q: '', kind: '' }; let now = null, focus = false;
    const pic = t => `<img alt="" src="${base}pics/${t.pic}.webp">`, link = p => `<a ${to(p.id)}>${esc(p.name)}</a>`;
    const SCENE = {
      meet: `<img class="dv" alt="" src="${base}pics/lead.jpg">`,
      pay: '<div class="cd k"></div><div class="cd b"></div><div class="ph"><div class="cd s"></div><b>$24.00</b><small>Hold near reader</small></div>',
      sale: `<div class="rc"><h4>Pizza shop</h4>${row('Held', '$24.00')}${row('Charged', '$22.00')}${row('Refunded', '$3.00')}</div>`,
      guard: `<div class="ph g"><small>Is this you?</small><b>$240.00</b>${finger}</div>`,
      keep: `<div class="ui kp"><div class="cd s"></div><div><small>Welcome back</small><b>Ana</b><small>Movie plan, every month</small></div></div>`,
      run: '<div class="ui rn"><small>Sales this week</small><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'
    };
    const scene = g => `<div class="sn ${g}" aria-hidden="true">${SCENE[g]}</div>`;
    const tale1 = t => `<a class="st t-${t.id}" ${to('story-' + t.id)}><div class="sp">${pic(t)}</div><h3>${esc(t.name)}</h3><p>${esc(t.short)}</p><small>${esc(t.trade)}, ${t.how}</small></a>`;

    root.classList.add('ps3');
    root.innerHTML = `<header class="bar"><div class="in"><button type="button" class="home">${ico('arrow-left')}Studio</button><a class="nm" ${to('')}>Product Studio</a><nav aria-label="Product Studio"><a data-t="all" ${to('all')}>Products</a><a data-t="stories" ${to('stories')}>Stories</a></nav><button type="button" class="find" aria-label="Find a product">${ico('search')}</button></div></header><main tabindex="-1"></main>`;
    const main = root.querySelector('main'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    $('.home').addEventListener('click', () => { if (o.back) o.back(); }); $('.find').addEventListener('click', () => { focus = true; go('all'); });
    root.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(a.dataset.go); });

    function front() {
      let i = 0; try { i = (Number(localStorage.getItem('ps-story')) || 0) % T.length; localStorage.setItem('ps-story', i + 1); } catch (e) { /* storage is off: show the first story */ }
      const t = T[i], rest = T.filter(x => x !== t).slice(0, 4);
      main.innerHTML = `<section class="hero"><div class="in"><div class="hx"><h1>Everything a business needs to get paid</h1><a class="btn" ${to('all')}>Explore products</a></div><img alt="A laptop, phones and card readers, each taking a payment" src="${base}pics/lead.jpg"><div class="hs t-${t.id}"><a class="ht" ${to('story-' + t.id)}><h2>${esc(t.name)}</h2><p>${esc(t.short).replace(/\. /g, '.<br>')}</p>${pic(t)}</a><a class="btn two" ${to('stories')}>Explore stories</a></div></div></section>
<section class="in grp"><div class="hh"><h2>What we offer</h2><a class="mo" ${to('all')}>See all products</a></div><div class="g6">${G6.map(g => `<a class="gl" ${to('all-' + g[0])}>${scene(g[0])}<h3>${g[1]}</h3><p>${g[3]}</p></a>`).join('')}</div></section>
<section class="in tl"><div class="hh"><h2>How businesses use it</h2><a class="mo" ${to('stories')}>Explore all stories</a></div><div class="s4">${rest.map(tale1).join('')}</div></section>`;
    }

    const fits = p => (!S.how || (S.how === 'o' ? p.how.includes('e') && p.how.includes('r') : p.how.includes(S.how))) && (!S.reg || !p.regions || (p.regions.includes(S.reg) && !(p.soon || '').includes(S.reg))) && (!S.q || (p.name + ' ' + p.what + ' ' + p.when + ' ' + (p.note || '') + ' ' + (p.kind || '')).toLowerCase().includes(S.q));
    const item = p => `<li><a ${to(p.id)}>${ico(p.icon)}<b>${esc(p.name)}${p.status ? `<em>${esc(p.status)}</em>` : ''}</b><span>${esc(p.what)}</span></a></li>`;
    function all(at) {
      const pick = (k, name, l) => `<fieldset><legend>${name}</legend>${l.map(x => `<button type="button" data-k="${k}" data-v="${x[0]}">${esc(x[1])}</button>`).join('')}</fieldset>`;
      main.innerHTML = `<div class="in pg"><h1>Products</h1><div class="cols"><aside><label class="q">${ico('search')}<input type="search" placeholder="Find a product" aria-label="Find a product" autocomplete="off"></label>${pick('how', 'Sold through', HOW)}${pick('reg', 'Region', [['', 'All']].concat(data.regions))}</aside><div class="ls" aria-live="polite"></div></div></div>`;
      const q = $('.q input'), list = $('.ls'); q.value = S.q;
      const run = () => { $$('aside button').forEach(b => b.setAttribute('aria-pressed', S[b.dataset.k] === b.dataset.v));
        list.innerHTML = G6.map(g => { const l = of(g[0]).filter(fits); return l.length ? `<section data-g="${g[0]}"><h2>${g[1]}</h2><p>${g[2]}</p>${g[0] === 'pay' ? KINDS.map(k => { const y = l.filter(p => p.kind === k[0]); return y.length ? `<h3>${k[1]}</h3><ul>${y.map(item).join('')}</ul>` : ''; }).join('') : `<ul>${l.map(item).join('')}</ul>`}</section>` : ''; }).join('') || '<p class="none">Nothing matches. Try a shorter word, or choose All.</p>'; };
      $('aside').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { S[b.dataset.k] = b.dataset.v; run(); } }); q.addEventListener('input', () => { S.q = q.value.trim().toLowerCase(); run(); }); run();
      if (at) { const s = $(`[data-g="${at}"]`); if (s) s.scrollIntoView(); } if (focus) { focus = false; q.focus(); }
    }

    function one(p) {
      const e = p.how.includes('e'), r = p.how.includes('r'), yes = data.regions.filter(x => p.regions && p.regions.includes(x[0]) && !(p.soon || '').includes(x[0])).map(x => x[1]), soon = data.regions.filter(x => (p.soon || '').includes(x[0])).map(x => x[1]);
      main.innerHTML = `<article class="in pg one"><a class="up" ${to('all-' + p.g[0])}>${ico('arrow-left')}${p.g[2]}</a><div class="top"><div><h1>${esc(p.name)}${p.status ? `<em>${esc(p.status)}</em>` : ''}</h1><p class="ld">${esc(p.what)}</p><h2>When a business needs it</h2><p>${esc(p.when)}</p></div>${scene(p.g[0])}</div>
<h2>How it works</h2><ol>${p.steps.map(s => `<li>${ico(s[0])}<span>${esc(s[1])}</span></li>`).join('')}</ol>
<h2>The details</h2><dl><div><dt>Where it works</dt><dd>${yes.length ? esc(yes.join(', ')) : 'The developer portal does not list regions for this one.'}${soon.length ? `<br>Coming to: ${esc(soon.join(', '))}` : ''}</dd></div><div><dt>Sold through</dt><dd>${e && r ? 'Ecomm and retail' : e ? 'Ecomm' : 'Retail'}</dd></div>${p.note ? `<div><dt>Good to know</dt><dd>${esc(p.note)}</dd></div>` : ''}${p.status ? `<div><dt>Status</dt><dd>In ${esc(p.status.toLowerCase())}, so it may still change.</dd></div>` : ''}${p.link && data.portal ? `<div><dt>Read more</dt><dd><a href="${esc(data.portal + p.link)}" target="_blank" rel="noopener">Developer portal ${ico('external-link')}</a></dd></div>` : ''}</dl>
<h2>Also in ${p.g[2].toLowerCase()}</h2><p class="also">${of(p.g[0]).filter(x => x.id !== p.id).map(link).join('')}</p></article>`;
    }

    function tales() {
      main.innerHTML = `<div class="in pg"><h1>Stories</h1><p class="ld">How real businesses take payments, and what happens behind each one.</p><fieldset class="line"><legend class="vh">Sold through</legend>${['', 'Ecomm', 'Retail', 'Omni'].map(h => `<button type="button" data-v="${h}">${h || 'All'}</button>`).join('')}</fieldset><div class="s3"></div></div>`;
      const run = () => { $$('.line button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.kind)); $('.s3').innerHTML = T.filter(t => !S.kind || t.how === S.kind).map(tale1).join(''); };
      $('.line').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { S.kind = b.dataset.v; run(); } }); run();
    }

    function tale(t) {
      const m = t.steps.filter(s => s[5]), k = T.indexOf(t), more = [1, 2, 3].map(n => T[(k + n) % T.length]);
      main.innerHTML = `<article><header class="th t-${t.id}"><div class="in"><div><a class="up" ${to('stories')}>${ico('arrow-left')}Stories</a><h1>${esc(t.name)}</h1><p class="ld">${esc(t.what)}</p><small>${esc(t.trade)}, ${t.how}</small></div>${pic(t)}</div></header>
<div class="in pg how"><div><h2>What happens</h2><table><thead><tr><th scope="col">${esc(t.who || 'The customer')}</th><th scope="col">The business</th><th scope="col">The payment</th></tr></thead><tbody>${t.steps.map(s => `<tr><td>${ico(s[0])}<b>${esc(s[1])}</b></td><td data-l="The business">${esc(s[2])}</td><td data-l="The payment"><p>${esc(s[3])}</p>${s[5] ? `<b class="amt">${s[5]} ${s[6]}</b>` : ''}${s[4].length ? `<p class="lk">${s[4].map(i => link(by(i))).join('')}</p>` : ''}</td></tr>`).join('')}</tbody></table></div>
<aside><h2>The money</h2><div class="rc"><h4>${esc(t.shop)}</h4>${m.map(s => row(s[5], s[6])).join('')}</div></aside></div>
<div class="in pg tw"><section><h2>Why businesses want this</h2><ul>${t.why.map(w => `<li>${ico('check')}${esc(w)}</li>`).join('')}</ul></section><section><h2>Words to know</h2><dl>${t.words.map(w => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl></section></div>
<section class="in tl"><div class="hh"><h2>More stories</h2><a class="mo" ${to('stories')}>Explore all stories</a></div><div class="s3">${more.map(tale1).join('')}</div></section></article>`;
    }

    function show(id) {
      id = id || ''; if (id === now && !focus) return; now = id;
      const g = id.startsWith('all-') ? G6.find(x => x[0] === id.slice(4)) : null, st = id.startsWith('story-') && T.find(t => t.id === id.slice(6)), p = by(id); if (g) S.how = S.reg = S.q = '';
      main.innerHTML = ''; main.scrollTop = 0; if (id === 'all' || g) all(g && g[0]); else if (id === 'stories') tales(); else if (st) tale(st); else if (p) one(p); else { now = id = ''; front(); }
      const tab = id === 'stories' || st ? 'stories' : id ? 'all' : ''; $$('nav a').forEach(b => { if (b.dataset.t === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
      if (id && (document.activeElement === document.body || !document.activeElement)) main.focus({ preventScroll: true });
    }
    show('');
    return { open(id) { show(id); }, close() { show(''); }, destroy() { root.innerHTML = ''; root.classList.remove('ps3'); } };
  }
  window.PSProducts = { mount };
})();
