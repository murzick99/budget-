# R Budget 2.1.0-rc.1
Based on uploaded Git commit e45b237dd51248af4bb037f5a9bf7bb55c4074e0 (2.0.0-rc.3).

- Goals reserve existing holdings in the linked account's base currency. No ledger transactions are generated; reserves do not change income, expense or net capital. This is bookkeeping, not a bank lock. Spending can cause a shortfall; the goals screen warns about it. Foreign-currency holdings are not automatically exchanged or reserved against a different currency.
- Goal editing, deletion, manual reserve/release, optional deadline, estimated monthly contributions; Ukrainian, Polish and English.
- Schema 6 adds goals; schema 5 migration keeps the original pre-migration snapshot. JSON backup/import includes goals. Older app versions cannot read schema 6. CSV remains a transaction export.
- Existing recovery route update-rc3.html retained for compatibility; it now installs 2.1.0-rc.1. The index, worker and app version must be deployed together.
- 46 Node.js tests passed: 33 prior core tests, 7 new goal tests, 6 worker tests. Mocked DOM and CacheStorage; not a physical-device or end-to-end browser test. The browser test script from the source archive was not rerun or updated.
- Before deployment: export JSON backup on each device. After deployment: check version, existing balances, goal creation, reserve/release, backup restore on a separate test profile, and offline behavior. Do not downgrade with schema 6 data.
