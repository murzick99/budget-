# R Budget 2.3.0-rc.1 — QA

Base: uploaded GitHub archive, commit dd1ac8086771d1b7ca46ce53abe1cf774d9b0caa (2.2.0-rc.1).
Schema: 8; migration from schema 7 retains a pre-migration backup.

Recurring income/expense rules support daily, weekly, monthly and yearly recurrence, month-end anchoring, pause/resume, edit, skip, delete, manual confirmation, a 30-day agenda and next calendar month forecast. Rules are denominated in their account currency; the forecast is an estimate converted at current rates. Confirmations post on the scheduled date, not the current date. No background payments or notifications; no actual bank transfers. Pending items do not change balances. A confirmed/skipped date advances the rule atomically with the ledger update. Repeated confirmation of the same scheduled date is rejected. Deleting a rule leaves historical transactions intact.

Executed: `node --check app.js` and `node --test core.test.cjs sw.test.cjs` — 59 passed, 0 failed (52 prior checks, 7 new). DOM, localStorage and Service Worker are simulated in these tests; physical iPhone and Windows UI tests were not performed. Before publishing, export a backup and test rule creation, income/expense selection, confirmation, pause, edit, skip, reload and offline behavior. A confirmed payment should change the balance exactly once. Historical FX estimates follow existing app behavior.
