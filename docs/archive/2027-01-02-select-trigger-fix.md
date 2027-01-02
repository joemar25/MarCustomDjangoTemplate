# Select trigger alignment — January 2, 2027

Task: [DJUI-001](../BACKLOG.md). The owner supplied a screenshot showing each selected label above its arrow and an oversized closed dropdown. PR #29 was already merged as `eff86be0ffe075b2e932fcb4ca8bc67b69e83443`; this fix starts from that current main.

## Correction

The customizable desktop select inherited the app's `display: block` declaration. The trigger now explicitly uses `display: flex`, center alignment and space between the selected value and icon. Its rules are separate from the popup picker. A non-shrinking right-aligned CSS chevron replaces the misplaced triangle. The control uses 16px text, consistent padding and a 48px minimum height.

This preserves the native select, existing supported options, storage/reset behavior, desktop picker enhancement and OS picker on primary touch devices. No JavaScript widget, new dependency, schema change or compatibility exception was added. A nearby comment and README maintenance note explain why trigger and picker layout must remain separate. The previously retrieved Modern Web Guidance branded-select guide informed this correction.

## Verification and limits

- `npm run build:assets`: passed; existing Browserslist dataset-age warning remains.
- `npm test`: four preference tests passed.
- `python manage.py test application.main --noinput`: four Django tests passed, including every supported rendered option and the native labels/names. The Django system check reported no issues.
- `python manage.py collectstatic --noinput --ignore admin`: passed; final CSS and compressed asset collected.
- One-off PostCSS assertions: stylesheet parses and exactly one enhanced trigger rule opts into `base-select` with flex display, center alignment and space-between layout. These inspect declarations, not computed browser layout.
- `STARTER_TEST_ORIGIN=http://127.0.0.1:8117 npm run smoke` (set through PowerShell): all six routes, four local assets and custom 404 passed under DEBUG=False/WhiteNoise. Served CSS exactly matched the corrected source.
- The local-preview restart initially did not execute because automatic approval review timed out. The permitted normal retry succeeded. This is resolved and is not an unsafe-action finding.
- Source critic: the supplied screenshot establishes the old bad trigger layout. Trigger and popup styles are now separate; icon placement does not add another line, and native control/option semantics are preserved in source. Browser attachment was attempted again but remains blocked by a network-policy requirement. **Source review completed; rendered desktop/mobile review pending.** No post-fix screenshot, measured control height or keyboard interaction is claimed.

The isolated checks use synthetic local settings. No database migration, credential change, main-branch update or live deployment was performed for this fix. Next: DJUI-001 post-fix visual and keyboard acceptance, then fix PR review/merge. Earlier hero/dropdown evidence remains in [the previous archive](2027-01-02-layout-dropdown-fix.md).

Implementation commit: `5da2ce750deac6fb0bd265f337b72b8fa0f20726`. Published in [draft PR #30](https://github.com/joemar25/MarCustomDjangoTemplate/pull/30) on `fix/preference-trigger-alignment`. The initial branch push hit a temporary GitHub connection failure; the normal retry succeeded. Merge and post-fix visual acceptance remain pending.
