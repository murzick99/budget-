# R Budget 2.3.2-rc.1 — QA

Source: uploaded GitHub snapshot `a30b8a3ddf7005105ed630d2f298aab07c21573b` (2.3.1-rc.1).

## Implementation
- Financial schema remains 8; existing accounting, backup and migration functions unchanged. UI preferences are saved separately in `rb-set`.
- Compact home with current capital across all accounts, expandable other currencies, up to 4 active accounts and 5 recent posted transactions. Account and recent transaction blocks may be hidden; planning shortcuts are optional.
- Existing detailed period dashboard remains accessible under Analytics → Period overview. All-account posted transaction history uses the selected period and pagination; future records remain available in the original per-account ledger.
- Explicit Back button for nested views, muted light/dark palettes, semantic navigation, keyboard focus restoration, modal keyboard trapping, 44px targets for principal controls, local text-size, contrast and motion options. No new dependencies.

## Executed checks
- Original snapshot: 62/62 Node.js tests.
- Updated release: `node --test core.test.cjs sw.test.cjs`: 69 passed, 0 failed. Seven new tests. Two previous UI assertions updated for intentional relocation of the detailed dashboard and optional shortcuts; financial expectations preserved.
- `node --check app.js`, `node --check sw.js`, `node --check update-rc3.js`: passed.
- CSS stylesheet parse: no top-level syntax errors.
- Browser: attempted the new compact-home/accessibility test in Chromium. Navigation to the local HTTP server failed with `net::ERR_BLOCKED_BY_ADMINISTRATOR`. No physical iPhone, Windows, VoiceOver, TalkBack, visual layout or end-to-end browser passes claimed. Accessibility improvements are not a WCAG compliance certification.

## Manual checks before stable release
1. Export a financial backup and retain the prior 2.3.1 release. Upload all changed files together, preserving their root-level names.
2. Activate 2.3.2-rc.1; confirm schema 8 and all previous records remain.
3. Home: only base currency initially, toggle other currencies, all accounts/history links, verify no income/expense KPI blocks. In Analytics → Period overview verify previous figures.
4. Open More → Settings, budgets, goals and payments; Back must return to the previous screen. Check desktop sidebar and mobile bottom bar.
5. In Settings, change text size, contrast, motion and home blocks; reload and check persistence. Check 320px and 393px widths, large fonts, light/dark themes and all three languages.
6. Verify keyboard focus and Escape in dialogs, screen-reader labels, real iPhone/desktop behavior, offline restart, export/import and ordinary transaction editing.

Update consists only of changed files; do not remove unchanged icons, manifest or theme.js. Browser test files are included for future testing, not required by the runtime.
