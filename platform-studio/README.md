# Platform Studio

Plain HTML, CSS and JavaScript. No build step, and nothing is loaded from the internet.

## See it first
Open `index.html` in a browser. Or open `single-file/platform-studio.html`, which is the same page packed into one file.

## Put it in your web app

**As its own page (simplest):** copy this folder to your static files and link to `platform-studio/index.html`.

**Inside a page of your app:** use a frame, so its styles and yours never mix:

    <iframe src="/static/platform-studio/index.html" title="Platform Studio"
            allow="autoplay" style="width:100%; height:calc(100vh - 64px); border:0"></iframe>

Here 64px is the height of your own header. If your app sends `X-Frame-Options` or `frame-ancestors`, it must allow your own site.

## The visitor's name
Set `userName` in `settings.js`. If your server already knows who is signed in, let it write the name into `index.html` instead (escaped, as with any user value). This one wins:

    <div id="platform-studio" data-visitor="Asha"></div>

## Files
| File | What it is |
|---|---|
| `settings.js` | The visitor's name |
| `platform-data.js` | The steps, systems, diagrams and Explore cards. Change the content here |
| `app.js`, `app.css` | The page: words, buttons, levels, sound |
| `scene3d.js` | The 3D airfield, flight and map, with three.js inside |
| `react-lib.js` | React, packed in. Your app does not need React |
| `routing.html`, `routing.js`, `routing.css` | The Routing blueprints page, opened from Route Planner |
| `images/` | Pictures shown before 3D starts, or on computers without 3D |
| `single-file/` | Both pages, each packed into one file. Keep the two together |

The single files are copies. A change to `settings.js` or `platform-data.js` does not reach them.

## For a security review
- Third-party code: React 18.3.1 and three.js 0.166.1 (MIT). Fonts: Newsreader, Instrument Sans and Schibsted Grotesk (SIL OFL). Licences are in `licenses/`.
- No network calls, cookies or tracking. It keeps two small notes in browser storage: that the opening was seen, and the last system opened.
- Content Security Policy: `index.html` works with `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'`. No inline scripts and no `eval`.
- The single files need inline scripts and styles, so use the folder version under a strict policy.
- The systems, numbers and payments are examples, not live data.
