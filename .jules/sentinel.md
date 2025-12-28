## 2025-12-28 - [Inline JavaScript Refactor]
**Vulnerability:** Extensive use of inline JavaScript and `onclick` handlers in `index.html`.
**Learning:** Inline scripts require `unsafe-inline` in Content Security Policy (CSP), which leaves the application vulnerable to Cross-Site Scripting (XSS).
**Prevention:** Always separate JavaScript logic into external files and use `addEventListener` instead of inline HTML event handlers. This allows for strict CSP configurations (e.g., `script-src 'self'`).
