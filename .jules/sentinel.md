## 2026-01-15 - Inline JavaScript & CSP
**Vulnerability:** Massive reliance on inline scripts and `onclick` handlers prevented the implementation of a strict Content Security Policy (CSP), leaving the site vulnerable to XSS.
**Learning:** Static sites often accumulate inline JS for "quick fixes" (popups, animations). Consolidating these into a single external file (`script.js`) with defensive null-checks allows for a shared logic base without errors on pages missing specific elements.
**Prevention:** Always start with external scripts. Use `textContent` instead of `innerHTML` for DOM manipulation.
