# R Budget 2.3.1-rc.1 — QA

Source: uploaded GitHub snapshot 756396729b5a3cb554bf34a434eb159c4c67f8a1.
Schema 8 unchanged. No new dependencies. Only navigation, CSS, version markers and test/docs changed.

Node.js: `node --test core.test.cjs sw.test.cjs` — 62 passed, 0 failed (59 existing + 3 navigation tests). Tests use a mocked DOM and cache, not a physical device.

Browser: attempted `python test_browser.py`; local HTTP navigation blocked by environment. No browser passes claimed. Browser test helper updated to navigate through More at mobile widths.

Manual checks after deployment: open More and all five destinations at 320/393px, desktop sidebar at 1366px, all languages and themes, offline restart, version 2.3.1-rc.1, schema 8. Back up financial data first.
