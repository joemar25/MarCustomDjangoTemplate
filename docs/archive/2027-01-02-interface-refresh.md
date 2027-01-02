# Interface refresh — January 2, 2027

Task: [DJUI-001](../BACKLOG.md). The owner clarified that the Django starter repository itself, not just its portfolio entry, needs the UI update and historical pre-AI label.

## Baseline and changes

The local clone was clean at f298596, after two fixes for missing static assets. The remote `main` landing template was read through the GitHub connector and still showed the same two placeholder values. The original Django tests had no test cases.

Replaced the placeholder landing page with an overview, three feature explanations and a historical note. The guest route is now a real example page showing view context. Preferences have a dedicated responsive page and reading preview; native labelled selects preserve all 32 themes, four fonts, five text sizes and three contrast choices. Supported home/index/guest route paths remain, with unique reverse names. A new CSS layer uses the existing DaisyUI theme tokens. The artificial loading overlay and icon-font dependency are no longer loaded.

Preference initialization validates stored values, handles denied storage, restores choices on every page and resets only display keys. The full-screen control reflects the actual browser state and reports unavailable access. Content remains readable without JavaScript. The original historical claim is distinguished from this AI-assisted January 2027 interface refresh in the UI and README.

Native control labels, focus styles, landmarks and skip navigation follow the retrieved `modern-web-guidance` accessibility guide. The dialog guidance was reviewed; a dedicated page was chosen because a preview should remain available while preferences change, so a modal/focus trap was unnecessary.

## Verification

All application checks used synthetic local environment values (`ALLOWED_HOSTS=localhost 127.0.0.1 testserver`, a non-live verification secret and `DEBUG=False`). No migration command or application database write was run. Environment: Python 3.14.3, Django 6.1.4, Webpack 5.114.5 after the lockfile fixes, DaisyUI 4.4.23.

- `npm run build`: passed after dependency fixes; production JavaScript is approximately 2.48 KiB before compression. The existing Browserslist dataset age warning remains.
- `npm test`: four preference tests passed, covering every supported value, invalid stored values, blocked/missing storage, reload persistence and reset preserving unrelated storage.
- `python manage.py test application.main --noinput`: four Django tests passed, covering six supported route paths, one main heading, unique IDs, four labelled controls, absolute static links, real view context and the custom 404.
- `python manage.py check`: passed with no issues.
- `python manage.py collectstatic --noinput --ignore admin`: passed; collected application assets updated. Unrelated vendor output from the initial full collection was restored from the clean baseline and has no content diff.
- `STARTER_TEST_ORIGIN=http://127.0.0.1:8117 npm run smoke` (environment set through PowerShell): six pages returned 200, all four linked local assets returned 200 with expected MIME types, historical and refresh attribution were present, and the unknown route returned the custom 404. This used the actual application with WhiteNoise and `DEBUG=False`, not a static HTML mockup.
- Focused Prettier checks passed for changed CSS/JavaScript/test/JSON/maintained Markdown files. Documentation link checks and Git whitespace checks are part of the final review.
- `npm audit --audit-level=moderate`: passed; zero vulnerabilities after the non-breaking lockfile updates. Audit results are point-in-time, not a security certification.
- Source design-critic pass: semantic landmarks/headings, keyboard focus, native labelled controls, text wrapping and responsive single-column rules reviewed. Replaced an internal external-link arrow, moved preference feedback next to its controls and distinguished original provenance from the refresh. Source color/structure inspection does not prove rendered contrast or interaction.
- Browser attachment to the actual Django preview was attempted, but the tool reported a network-policy requirement. **Source review completed; rendered desktop/mobile review pending.** No browser screenshots, keyboard interaction or viewport measurements are claimed.

The old README is preserved in [historical reference](readme-before-interface-refresh.md); its line-spacing idea remains unimplemented and deferred, not silently described as shipped. Current setup is the root README.

## Remaining acceptance

Source review and rendered desktop/mobile acceptance are separate. Rendered desktop/mobile acceptance remains blocked by the actual Django preview attachment failure; no general production-readiness verdict is made. Initial installation reported 15 npm findings (6 moderate, 8 high, 1 critical). All had fixes within existing version ranges; `npm audit fix --ignore-scripts` updated the lockfile without a forced major upgrade and reported zero remaining vulnerabilities. The affected production assets were rebuilt and checks repeated. Python requirements remain unpinned. Implementation commit: `ef30eb6af9751e882d1773621cde41dd7ab98e8f`. Published for review in [draft PR #28](https://github.com/joemar25/MarCustomDjangoTemplate/pull/28) on `ui/django-starter-refresh`. Main is unchanged; rendered acceptance and merge remain pending. No deployment was performed.

## Release preflight

The owner supplied a screenshot of the old live Render interface. HTTP verification returned the old Welcome title and placeholder content, with no showcase stylesheet; PR #28 was still an unmerged draft. Live merge/deployment approval was requested separately.

The Vercel status on the reviewed branch failed while the current main status passed. The new generic npm build script was renamed to the explicitly scoped `build:assets` command to keep frontend asset generation distinct from the Django platform build. This is an isolated hypothesis check on the review branch; hosted verification must confirm the result before calling the preview issue fixed. The actual application asset generation commands are unchanged. Current Vercel build documentation: https://vercel.com/docs/frameworks/full-stack/django and https://vercel.com/docs/builds/configure-a-build .

`npm run build:assets` passed with unchanged generated application code, and all four preference tests passed again. Vercel CLI log inspection is blocked because this environment has no Vercel credentials; no login, token search or deployment command was attempted. Main and Render remain unchanged pending release approval. The hosted status of the revised branch must be checked separately.

The hosted Vercel status for correction commit `1f43514de1be647519ced55e636b5d50364fab4b` returned **success**, after the same status on `c8898c034da65c1cc397697f7e40a0b367831ebd` failed. The asset-build scoping issue is therefore verified fixed on the hosted preview. Subsequent changes only update this tracking evidence. CLI access to private logs is no longer a blocker for this corrected build. Live Render release still requires the pending merge/deployment approval; no release or main-branch change has occurred.
