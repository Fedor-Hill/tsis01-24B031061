# T8 — Deployment & Launch Evidence

## Hosting & Repository Details
- **Source Repository:** `https://github.com/Fedor-Hill/tsis01-24B031061`
- **Public HTTPS URL:** `https://fedor-hill.github.io/Fedor-Hill/`
- **Release Tag:** `v1.0`
- **Static Entry Point:** `src/index.html` (ready for `htdocs/` on InfinityFree or GitHub Pages)

## Launch Verification Summary
- Served `src/` over HTTP and verified in headless Chromium at both `1440x900` (desktop) and `375x812` (mobile, zero horizontal overflow).
- Confirmed all language buttons (`data-testid="lang-kk"`, `lang-ru`, `lang-en`), `<html lang>` updates, and `data-section` markers (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- Confirmed `materials/avatar.jpg` loads with HTTP `200` and all external links use `https://` with `rel="noopener noreferrer"`.
