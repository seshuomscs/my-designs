// Puts the studio on the page. The element's data-name is the visitor, data-base is where the studio files are.
(() => {
  const el = document.getElementById('studio'), base = el.dataset.base || '', extra = window.PLATFORM_STUDIO || {};
  PSStudio.mount(el, { name: el.dataset.name || extra.userName || '', base: base && !base.endsWith('/') ? base + '/' : base });
})();
