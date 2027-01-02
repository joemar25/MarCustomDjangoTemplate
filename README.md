# Mar · Django Starter

A personal Django starting point by Joemar Cardiño: reusable page layouts, a small server-rendered example, and browser-local display preferences.

**Original starter built before I used AI coding tools.** The original project predates my use of AI coding tools; the interface was refreshed with AI assistance in January 2027. The historical label describes the original work, not every later change.

## Explore the starter

- **Overview** (`/`): what the starter provides and where it began.
- **Example page** (`/guest/`): a real Django view passing context and a helper result into the shared layout.
- **Preferences** (`/settings/`): theme, font, reading size and contrast controls beside a live reading preview. Choices apply across pages and persist in this browser when local storage is available. Reset changes only the four display preferences.

The interface uses Django templates, Tailwind CSS, DaisyUI theme tokens and a small Webpack JavaScript bundle. It uses native select controls, visible keyboard focus and readable content without JavaScript. It has no account or server-side preference database. This is a starter, not a finished production application.

## Run locally

Use a supported Python version for the Django version installed by `requirements.txt`, plus Node.js and npm. Requirements are currently unpinned; the tested environment is recorded in [verification](docs/archive/2027-01-02-interface-refresh.md).

```sh
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
npm ci
npm run build:assets
```

Create a local `.env` beside `manage.py` (never commit it):

```dotenv
APP_NAME=mar-starter
SECRET_KEY=replace-with-a-new-random-secret
ALLOWED_HOSTS=localhost 127.0.0.1
DEBUG=True
```

Create `application/_core/database/` for the local SQLite file, then:

```sh
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. Admin routes remain disabled in `application/_core/urls.py`; enabling or exposing administration is a separate decision.

## Edit and verify

Page templates live in `application/main/templates/main/`; the shared shell lives in `application/templates/`. Interface styles are in `application/static/css/showcase.css`. `application/static/js/main_controller.js` initializes preferences; `preferences.js` contains storage and validation rules. Supported options come from `application/static/js/utility_controller/settings_helpers/data/settings_option_selector_data.json`.

```sh
npm run dev-tw
npm run dev-js
# One-off production asset build:
npm run build:assets
npm test
python manage.py test application.main
python manage.py check
```

For HTTP smoke checks, run a production-style local server with `DEBUG=False` and collected assets, then run `npm run smoke`. Set `STARTER_TEST_ORIGIN` to its origin if it is not `http://127.0.0.1:8000`.

After changing templates or assets, rebuild and run `python manage.py collectstatic --noinput` for a configured deployment. Collected files in `static/` are generated output. A hosted site changes only after the source is pushed and that deployment is rebuilt; editing a local clone does not update GitHub or a running deployment.

Before deploying, configure a real secret, `DEBUG=False`, exact allowed hosts and HTTPS; review dependencies and deployment settings separately. There is no blanket production-readiness claim. Current unresolved work is in the [single backlog](docs/BACKLOG.md).

## Interface maintenance

- **Keep app layouts separate from framework components.** The landing grid uses `.starter-hero`. DaisyUI's `.hero > *` explicitly puts every direct child into the same grid cell, so using that class for two independent columns makes them overlap. Do not solve a selector collision with positional offsets or z-index; use an app-owned layout class and check both desktop and phone layouts.
- **Keep dropdowns native.** `main/settings.html` renders labelled, named select controls from the shared option catalog. `showcase.css` styles their controls and enhances the desktop picker with `appearance: base-select` where supported. The enhanced desktop trigger has its own `display: flex` row to keep the selected value and chevron aligned; its layout rules are separate from `::picker(select)`. Touch devices retain their operating-system picker. Selection, keyboard behavior and focus stay with the browser; no JavaScript listbox or extra picker library is needed.
- **Keep the code readable.** Django blocks and HTML elements use multiple lines with two-space template indentation. Preference definitions in `views.py` have explicit fields and readable option labels. Add a comment for framework constraints or non-obvious behavior, rather than restating straightforward code.
- **Verify the combined result.** Build and collect assets after changing CSS or templates. Run the preference and Django tests plus the HTTP smoke check, then visually check `/` and `/settings/` on desktop and mobile, including an open dropdown, keyboard focus, both light/dark colors and the largest text size. HTTP and data tests alone do not validate layout.

## Attribution

Original starter by [Joemar Cardiño](https://github.com/joemar25). Theme system: [DaisyUI](https://daisyui.com/) and [Tailwind CSS](https://tailwindcss.com/). Original loading-animation reference: [Skeleton tutorial](https://www.youtube.com/watch?v=tvGR675k5No); the refreshed pages do not hide content behind an artificial loader. See [LICENSE](LICENSE).
