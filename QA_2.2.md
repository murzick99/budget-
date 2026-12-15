# R Budget 2.2.0-rc.1

Based on uploaded commit 8435f6a7f94dba8ce0b1983c58cd9af3cf35cd42.

- Monthly overall and category expense limits, one per month/category; five currencies.
- Actual expenses only, including transfer fees, excluding transfer principal and future transactions. Historical FX values are reused; estimates are labeled.
- Daily remaining allowance uses remaining calendar days including today; historical months show no daily allowance. Limits are not cash reservations and overlap with category limits.
- Schema 7 migration, backup/import/reset support. Previous schema backup retained using existing mechanism.
- Existing release update mechanism retained with new version markers.
- Node.js: 52/52 tests passed (46 existing, with version expectations updated, and 6 new budget tests). Mocked DOM and CacheStorage; physical iPhone, Windows and live deployment not tested. No new dependencies.
