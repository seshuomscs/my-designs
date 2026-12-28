# Platform Studio

One page for a Python web app. No build step, and nothing is loaded from the internet.

## Put it in your Python app
1. Copy `static/platform-studio` into your app's `static` folder.
2. Copy `templates/platform_studio.html` into your app's `templates` folder.
3. Add the route from `example_app.py`, and pass the signed-in person's first name as `user_name`.

To try it first, run `python example_app.py` (it needs Flask) and open `http://localhost:8000/platform-studio`.

**Not Flask?** Change one line at the top of the template.
- FastAPI: `{% set studio = url_for('static', path='platform-studio') %}`
- Django: delete that line, put `{% load static %}` at the top, and write each address as `{% static 'platform-studio/app.css' %}`. For the name use `{{ user_name|default:'' }}`.

**Inside a page that has your own header:** put the studio in a frame, so its styles and yours never mix. Here 64px is the height of your header.

    <iframe src="/platform-studio" title="Platform Studio" allow="autoplay"
            style="width:100%; height:calc(100vh - 64px); border:0"></iframe>

If your app sends `X-Frame-Options` or `frame-ancestors`, it must allow your own site.

## See it without Python
Open `static/platform-studio/index.html` in a browser.

## Machines with animations switched off
Many office computers have this. There, Enter plays everything, and a second choice, Enter without movement, shows still screens. The page remembers the choice, and it can be changed from the airfield.

## Loading
The opening screen waits while the 3D scenes are prepared, and the line fills as it goes. Enter appears when everything is ready, so the flight does not stutter. It also measures how fast the machine is and picks the 3D quality to suit. The words stay sharp either way.

## Is it fast enough?
Add `?speed` to the address, for example `/platform-studio?speed`. A small label shows how many times a second the picture is drawn, and by which graphics card. 30 or more looks smooth. Below about 15 looks slow.

## Files in `static/platform-studio`
| File | What it is |
|---|---|
| `settings.js` | The visitor's name when Python does not send one |
| `platform-data.js` | The steps, systems, diagrams and Explore cards. Change the content here |
| `app.js`, `app.css` | The page: words, buttons, levels, sound |
| `scene3d.js` | The 3D airfield, flight and map, with three.js inside |
| `react-lib.js` | React, packed in. Your app does not need React |
| `routing.html`, `routing.js`, `routing.css` | The Routing blueprints page, opened from Route Planner |
| `images/` | Pictures shown before 3D starts, or when 3D is turned off |
| `single-file/` | Both pages, each packed into one file, for sending to someone. Changes to the files above do not reach them |

## For a security review
- Third-party code: React 18.3.1 and three.js 0.166.1 (MIT). Fonts: Newsreader, Instrument Sans and Schibsted Grotesk (SIL OFL). Licences are in `static/platform-studio/licenses`.
- No network calls, cookies or tracking. It keeps a few small notes in browser storage: that the opening was seen, the last system opened, the movement choice, and, until the tab closes, the page's own address.
- Content Security Policy: it works with `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'`. No inline scripts and no `eval`.
- The systems, numbers and payments are examples, not live data.
