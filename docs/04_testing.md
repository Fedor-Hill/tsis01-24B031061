# T6 — Testing, Security & Quality

## Test Strategy
Testing combines automated Node.js dictionary/syntax checks, headless Chromium DOM & layout checks (including `375px` mobile no-horizontal-overflow and `1440x900` desktop), manual user testing, and a security/privacy audit.

See `docs/tests.csv` for all 12 executed test cases (`T-01`–`T-12`) mapped to `AC-01`–`AC-06` and linked to `docs/evidence/` screenshots.

## Security & Dependability Review
- **XSS Prevention:** Zero `innerHTML` or `eval`; all dynamic nodes use `document.createElement` and `.textContent`.
- **External Links:** All `target="_blank"` links include `rel="noopener noreferrer"`.
- **Storage:** `localStorage` stores only `fedor_hill_lang` and `portfolio_theme`, wrapped in `try/catch`.
- **Graceful Failure:** Unknown URL hashes (e.g., `#invalid-route-xyz`) fall back cleanly to `#home`.
