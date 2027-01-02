# Hero layout and preference dropdowns — January 2, 2027

Task: [DJUI-001](../BACKLOG.md). The owner supplied a screenshot of overlapping hero content and requested better dropdown UI and readable, maintainable code. PR #28 had already merged into main at `a834b708a4451131b730a2d0e5773ec9aab9effd`, so this correction is based on that main branch.

## Observed defect and correction

The screenshot is rendered evidence of the original overlap. Source inspection confirmed that DaisyUI emits `.hero > * { grid-column-start: 1; grid-row-start: 1; }`. The app used the same `.hero` class for an ordinary two-column layout, so both direct children occupied one grid cell. The earlier route/data checks did not exercise computed browser layout.

The landing page and its responsive CSS now use `.starter-hero`, which does not opt into DaisyUI's component. No positioning offsets, z-index patches or special desktop-only recovery were added. Existing desktop columns and phone stacking rules stay in the app-owned layout.

Preference controls remain native labelled selects with stable names and values. Styling now covers the trigger, focus/hover treatment, desktop picker surface, scrolling, option spacing, selected state and checkmark. `appearance: base-select` is enabled only where supported on a fine-pointer, hover-capable device; touch and other native pickers keep operating-system interaction. This follows the retrieved Modern Web Guidance branded-select guide. No JavaScript combobox, picker library or manual focus management was added.

The landing page, settings page, shell and navigation are formatted as readable multiline Django templates. Preference definitions and tests use clear names and layout; the shared option catalog remains authoritative. README interface-maintenance notes explain the selector collision, native picker design and verification workflow.

## Verification and critic evidence

- `npm run build:assets`: passed; existing Browserslist dataset-age warning remains.
- `npm test`: four preference tests passed, including all supported values, storage denial, persistence and reset.
- `python manage.py test application.main --noinput`: four Django tests passed after strengthening rendered-control checks to compare every option against the shared catalog and require native field names. This verifies all 32 themes, four fonts, five sizes and three contrasts in the rendered markup.
- `python manage.py check`: passed with no issues.
- `python manage.py collectstatic --noinput --ignore admin`: passed; corrected application CSS and compressed output collected.
- `STARTER_TEST_ORIGIN=http://127.0.0.1:8117 npm run smoke` (set through PowerShell): six supported paths returned 200, all four linked assets returned 200 with expected MIME types, and the custom unknown page returned 404.
- One-off production assertions: served HTML uses the isolated hero class; served showcase CSS exactly matches the source file; PostCSS parses the stylesheet; native desktop picker enhancement and touch/native behavior rules are present. These are source/HTTP checks, not computed layout measurements.
- Source critic: confirmed and removed the framework-selector collision; inspected the existing phone stacking breakpoint, zero-minimum grid columns, native labels/control semantics, focus treatment and theme variables. The user's screenshot establishes the pre-fix defect only.
- Browser attachment for the corrected local site was attempted through the browser skill but reported the same network-policy requirement. **Source review completed; rendered desktop/mobile review pending.** No corrected screenshot, keyboard interaction or viewport acceptance is claimed.

Verification uses synthetic local environment values and DEBUG=False. No application migration, database repair, account change or deployment was performed by this fix.

## Remaining acceptance

Next: DJUI-001 — inspect the corrected `/` and `/settings/` on desktop and mobile, an open dropdown, keyboard interaction, light/dark themes and the largest text size; then review/merge the fix PR. This work does not claim general production readiness. Earlier implementation and hosting evidence remains in [the original refresh archive](2027-01-02-interface-refresh.md).

Implementation commit: `07d48023f51b8164d82ac58c744ae6b81cf5de92`. Published in [draft PR #29](https://github.com/joemar25/MarCustomDjangoTemplate/pull/29) on `fix/starter-layout-dropdowns`. Main and the live service are unchanged by this fix; post-fix rendered acceptance and merge remain pending.
