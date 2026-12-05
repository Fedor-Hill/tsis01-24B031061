# AGENTS.md — Repository Instructions & Conventions

## Scope
This repository (`tsis01-24B031061`) contains the static personal portfolio website for Fedor Hill (`src/`) and the complete TSIS #01 engineering documentation (`docs/`, `ai/`, `submission/`).

## Commands
- Serve `src/` locally: `cd src && python3 -m http.server 8080`
- JS syntax check: `node -c src/js/i18n.js && node -c src/js/content.js && node -c src/js/app.js`

## Coding Conventions
- Keep `src/js/i18n.js`, `src/js/content.js`, and `src/js/app.js` separated by concern.
- Never use `innerHTML` or `eval`; construct dynamic DOM with `document.createElement` and `.textContent`.
- Keep phrasing-only elements (`<span>`, `<svg>`) inside `<button>` Metro tiles.
- Keep `data-testid="lang-kk|ru|en"` and `data-section` markers intact.
- Maintain WCAG AA contrast (>= 4.5:1) across both dark and light themes.

## Acceptance Criteria
- `AC-01` – `AC-06` in `docs/requirements.csv` and `docs/tests.csv` must pass.
- No secrets, tokens, phone numbers, home addresses, or academic grades may ever be committed.
