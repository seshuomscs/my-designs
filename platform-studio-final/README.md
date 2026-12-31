# Platform Studio

The complete studio: the home page (a two-floor building with a room for each part), Product Studio, System Studio and the payment tour. One page for a Python web app. No build step, no React, and nothing is loaded from the internet.

## See it now, without Python
1. On the main page of this repository choose **Code**, then **Download ZIP**, and unzip it.
2. Open `platform-studio-final/static/platform-studio/index.html` in Chrome or Edge.

The tour has sound. It is best with headphones.

## Put it in your Python app
1. Copy `static/platform-studio` into your app's `static` folder. If the earlier Platform Studio is already there, replace that whole folder.
2. Copy `templates/platform_studio.html` into your app's `templates` folder.
3. Copy `systems.py` and the `config` folder next to your app's main file. They need `pyyaml`.
4. Add the three routes from `example_app.py`, and pass the signed-in person's first name as `user_name`. Decide who may open the check page.

To try it first, run `pip install -r requirements.txt`, then `python example_app.py`, and open `http://localhost:8000/platform-studio`.

**Updating from an earlier copy?** Replace both the folder and the template, and add `systems.py`, `config` and the two new routes, because System Studio now reads its files through Python. Then refresh once with Ctrl+F5, so the browser does not keep the old home page.

**Not Flask?** Change one line at the top of the template.
- FastAPI: `{% set studio = url_for('static', path='platform-studio') %}`. The address of the systems route stays the same if its function has the same name.
- Django: put `{% load static %}` at the top, and replace that line and the `{{ studio }}` addresses with `{% static 'platform-studio/...' %}`. For the name use `{{ user_name|default:'' }}`, and `{% url 'platform_studio_systems' %}` for the systems route.

**Inside a page that has your own header:** put the studio in a frame, so its styles and yours never mix. Here 64px is the height of your header.

    <iframe src="/platform-studio" title="Platform Studio" allow="autoplay"
            style="width:100%; height:calc(100vh - 64px); border:0"></iframe>

If your app sends `X-Frame-Options` or `frame-ancestors`, it must allow your own site.

## Good to know
- **The film is 17 MB.** The first visit needs a moment to load it. Let the browser keep a copy (`Cache-Control`) and later visits start at once.
- **Skip to the landing** works best when the server can send part of a file ("range requests"). Flask, nginx and most servers do. If yours does not, the tour shows the ending as a still picture instead.
- **Windows animations switched off:** the tour still plays. The small movements when you point at something play too: the lights on the Systems board and the objects in System Studio. The opening, the lights on the roads and the zoom between places stay off, so a click takes you straight there.

## Change the systems and their architecture
You never edit HTML for this. System Studio draws itself from the `config` folder.

| File | What it is |
|---|---|
| `config/systems.yaml` | The systems on the platform: names, colors, 3D objects, links |
| `config/architecture/<id>.yaml` | What is inside one system. One file for each system |
| `config/architecture/_example.yaml` | How to write one. Copy it to start |

1. List the parts and what each one calls. Everyday words such as `eks`, `kafka`, `oracle` and `redis` get the right shape, and the page finds a place for every part.
2. Save, and refresh the page.
3. Something wrong? Open `/platform-studio/check`, or run `python systems.py`. It tells you which file and which part to fix. Until then visitors keep seeing the last good version.

If the app starts while `systems.yaml` itself has a mistake, the Systems room says it is being updated and the rest of the studio works.

Opening `index.html` without Python shows a saved copy. Run `python systems.py --write` to refresh it.

The systems here are made up. Keep the real ones in your own copy of `config`.

## Change everything else
The rest is in `static/platform-studio`.

**Link the products to your developer portal:** put its web address in `portal` in `settings.js`. It is empty here, so the links are not shown.

| File | What it is |
|---|---|
| `products/products.js` | Every product in the Product Studio: its words, steps, regions |
| `products/stories.js` | The business stories, step by step |
| `products/explorer.js`, `products/explorer.css` | The Product Studio pages and how they look. The six groups are at the top |
| `products/pics/` | The devices picture and one picture per story |
| `systems/system.js`, `systems/system.css` | System Studio and how it looks |
| `systems/objects.js`, `systems/icons.js` | The 3D objects, drawn with code, and the small icons |
| `tour.js` | The tour. The words of the eight steps are at the top |
| `tour-film.js` | When each word appears in the film, and the height of the jet |
| `studio.js`, `studio.css` | The home page, the rooms and search |
| `tour.css`, `page.css`, `start.js` | How the tour looks, and the few lines that start the page |
| `settings.js` | The visitor's name when Python does not send one, and your portal address |
| `img/`, `film/`, `fonts/` | Pictures, films and fonts |

## For a security review
- No third-party code, apart from the Tabler icon shapes (MIT) and, in Python, PyYAML. The config files are read with its safe loader. Fonts: Newsreader and Instrument Sans (SIL OFL), licences in `static/platform-studio/licenses`.
- No network calls, cookies or tracking. The sound is made in the browser.
- Browser storage: three small notes. `pss-seen` says this browser has opened the page before, so the lights-on opening plays only on the first visit. `ps-story` is a counter, so the Product Studio shows a different story each time. `platform-studio-systems-seen` says System Studio has played its opening. Nothing about the person.
- Content Security Policy: tested with `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'`. No inline scripts and no `eval`.
- The products, systems and the payment are examples, not live data.
