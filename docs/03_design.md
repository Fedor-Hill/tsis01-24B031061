# T3 — Software Design & Architecture

## Architecture & File Responsibilities
- `src/index.html`: Semantic Start Screen (`data-section="intro"`), square floating header (`avatar`, `Go back`, centered `#header-section-title`, Light/Dark theme toggle, `data-testid="lang-*"` switcher), and `#section-view`.
- `src/css/styles.css`: Responsive 3-column / 2-column / 1-column Metro grid, Light/Dark CSS variables, turquoise site accent (`#14b8b8` with `#0b1215` ink), vertical live-tile transitions, and `prefers-reduced-motion` rules.
- `src/js/i18n.js`: UTF-8 translation dictionary (`kk`, `ru`, `en`, `es`) and `fedor_hill_lang` persistence.
- `src/js/content.js`: Localized section data (`about`, `education`, `subjects`, `achievements`, `activities`, `projects`, `plans`, `contact`).
- `src/js/app.js`: Hash router (`#home`, `#<section>`), LiveTile up/down controller, theme manager (`portfolio_theme`), and clipboard helper.

## Design Decisions & Trade-Offs
1. **Zero-Dependency Vanilla Stack vs. CSS/JS Frameworks:** Eliminates build steps and CDN dependencies for instant static loading on GitHub Pages/InfinityFree; trade-off is maintaining custom DOM helpers (`el()`) and live-tile animation timers.
2. **Direct Email + Copy to Clipboard + GitHub vs. Contact Form Backend:** Removes backend/spam complexity while keeping Contact Me fast, accessible, and privacy-preserving.
3. **Turquoise (`#14b8b8`) + Dark Ink (`#0b1215`) vs. White Text on Turquoise:** Pairing bright turquoise with dark ink achieves 7.72:1 contrast (WCAG AAA) while keeping the vibrant turquoise look.
