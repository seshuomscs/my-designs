# Build Factory landing page

Plain HTML, CSS and JavaScript. No build step, and nothing is loaded from the internet.

## See it first
Open `index.html` in a browser.

## Add your details
Edit `settings.js`. It holds the tool addresses, the PI Board rows, the tools in each area and the greeting name.

## Put it in your web app

**As its own page:** copy the folder to your static files and link to `build-factory/index.html`.

**Inside one of your own pages:** load `build-factory.css`, then these scripts in this order: `three-lib.js`, `factory-scene.js`, `settings.js`, `build-factory.js`. Then:

    const page = BuildFactory.mount(element, { userName: 'Asha' });
    // when leaving the page
    page.destroy();

The element needs a height, for example `height: 100vh`, or `calc(100vh - 64px)` below a 64px header.

## If it does not move
- The factory moves by default, even on computers with animations switched off. `motion` in `settings.js` changes that.
- If the page says 3D is switched off, the browser is blocking WebGL. Check `chrome://gpu` or `edge://gpu`, and ask your desktop team about hardware acceleration.

## Files
| File | What it is |
|---|---|
| `settings.js` | Links, names, tools. The file you change |
| `build-factory.js` | Panels, menu, the ride and the bottom bar |
| `factory-scene.js` | The 3D factory |
| `build-factory.css` | Styles, all under `.bf` |
| `three-lib.js` | three.js 0.170.0, the 3D library |
| `index.html`, `page.css`, `start.js` | The stand-alone page |
| `images/` | Backup pictures for computers without 3D, and the mark |

## For a security review
- Third-party code: three.js 0.170.0 (MIT). Fonts: Inter and Space Grotesk (SIL OFL). Licences are in `licenses/`.
- No network calls, cookies, browser storage or tracking.
- Content Security Policy: it needs scripts, styles, fonts and images from your own site, plus inline style attributes (`style-src-attr 'unsafe-inline'`). It uses no inline scripts and no `eval`.
- The PI Board rows are examples, not live data.
