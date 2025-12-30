## 2025-12-30 - Inline JavaScript Refactoring
**Vulnerability:** Use of inline scripts and `onclick` handlers in HTML.
**Learning:** Inline scripts prevent the implementation of a strict Content Security Policy (CSP), making the application more vulnerable to XSS.
**Prevention:** Consolidate all JavaScript logic in external files (e.g., `assets/js/script.js`) and use `addEventListener` for event handling. This allows for a CSP that disallows inline scripts (`script-src 'self'`).
