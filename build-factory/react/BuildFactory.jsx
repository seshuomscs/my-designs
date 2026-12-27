import { useEffect, useRef } from 'react';

// Put the build-factory folder in your app's public (static) folder and set BASE to where it is served.
const BASE = '/build-factory/';
const FILES = ['three-lib.js', 'factory-scene.js', 'settings.js', 'build-factory.js'];
let loading;

function load() {
  if (loading) return loading;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = BASE + 'build-factory.css';
  document.head.appendChild(css);
  loading = FILES.reduce((before, file) => before.then(() => new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = BASE + file;
    s.onload = done;
    s.onerror = () => fail(new Error('Could not load ' + s.src));
    document.body.appendChild(s);
  })), Promise.resolve());
  loading.catch(() => { loading = undefined; });
  return loading;
}

// <BuildFactory userName="Asha" links={{ 'PI Board': '/pi-board' }} />
export default function BuildFactory({ userName, links }) {
  const box = useRef(null);
  const linkKey = JSON.stringify(links || {});
  useEffect(() => {
    let page, gone = false;
    load().then(() => {
      if (gone) return;
      const base = window.BUILD_FACTORY_SETTINGS;
      page = window.BuildFactory.mount(box.current, {
        assets: BASE,
        userName: userName || base.userName,
        links: { ...base.links, ...JSON.parse(linkKey) }
      });
    }).catch((e) => console.error(e));
    return () => { gone = true; if (page) page.destroy(); };
  }, [userName, linkKey]);
  return <div ref={box} style={{ height: '100vh' }} />;
}
