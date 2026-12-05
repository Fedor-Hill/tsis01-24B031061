# T7 — Agentic Code Review

An independent `research` subagent (`Code Quality Reviewer`) audited `index.html`, `css/styles.css`, `js/app.js`, `js/content.js`, and `js/i18n.js` against requirements, security, accessibility, and maintainability. Every important finding was verified directly with Python contrast calculations, Node.js checks, and headless Chromium DOM inspections.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Fix WCAG AA color contrast failures on turquoise buttons/badges (`2.93:1` with white text) and tile hover states | corrected | Instead of dulling turquoise to dark teal, I paired bright turquoise (`#14b8b8`, hover `#22cccc`) with dark ink (`#0b1215`, `7.72:1`) and darkened emerald/orange/winblue/cyan tile fills (`>= 5.2:1`). | `src/css/styles.css`, Python WCAG check, `T-10` |
| R-02 | Restore the short privacy statement in `#contact` alongside `fedor.hill69@gmail.com` | accepted | `Project.md` (`FR-03`, `US-06`, `AC-06`) requires a short privacy notice; restoring `.privacy-box` keeps Contact Me compliant without bringing back a form. | `src/js/content.js`, `src/js/app.js`, `T-05` |
| R-03 | Remove invalid block and heading elements (`div`, `h1`, `h2`, `p`, `ul`, `li`) inside `<button>` tiles | accepted | HTML5 `<button>` only permits phrasing content; replacing inner tags with `<span>` and adding `.sr-only` `<h1>` keeps 19/19 buttons valid while preserving layout. | `src/index.html`, `src/js/app.js`, `T-10` |
| R-04 | Add `alt` text on images and `data-testid` / `data-section` markers for automated checks | accepted | Required by the TSIS Submission Guide automated browser rules (`alt="Fedor Hill"`, `data-testid="lang-kk|ru|en"`, `data-section="intro|privacy"`). | `src/index.html`, `src/js/app.js`, `T-01`, `T-02` |
| R-05 | Delete `materials/wallpaper/wallpaper.jpg` (8.6 MB) from the repository | rejected | Kept the original wallpaper archived in the main repo's `materials/` folder as part of project history, while excluding unused assets from `src/` for clean deployment. | `for_tsis/src/materials/avatar.jpg`, `T-06` |
