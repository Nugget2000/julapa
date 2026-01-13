## 2026-01-13 - Static Site CSP Implementation
**Vulnerability:** Extensive inline JavaScript and `onclick` handlers prevented the implementation of a strict Content Security Policy (CSP), leaving the site vulnerable to XSS.
**Learning:** In simple static sites without a build process, shared JavaScript files must use defensive programming (null checks) to avoid errors on pages where certain elements are missing.
**Prevention:** Consolidate logic into `assets/js/script.js`, replace inline handlers with `addEventListener`, and implement a strict CSP `<meta>` tag immediately.
