# Fedor Hill — Personal Portfolio (`tsis01-24B031061`)

Static, zero-dependency, 4-language (`kk`, `ru`, `en`, `es`) Windows 8.1 Metro-inspired personal portfolio website built for **TSIS #01 (Software Engineering)**.

- **Repository URL:** [https://github.com/Fedor-Hill/tsis01-24B031061](https://github.com/Fedor-Hill/tsis01-24B031061)
- **Live HTTPS URL:** [https://fedor-hill.github.io/Fedor-Hill/](https://fedor-hill.github.io/Fedor-Hill/)

## Scope & Commands

- **Run locally:**
  ```bash
  cd src && python3 -m http.server 8080
  ```
- **Syntax check:**
  ```bash
  node -c src/js/i18n.js && node -c src/js/content.js && node -c src/js/app.js
  ```

## Conventions & Acceptance Criteria

- Pure HTML5, CSS3, and Vanilla JS (UTF-8, zero external CDNs or frameworks).
- Language switcher buttons use `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`, `data-testid="lang-es"` and update `<html lang>` and `<title>`.
- Content blocks use `data-section` markers (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- Strict privacy: zero phone numbers, home addresses, grades, transcripts, or secrets.
