## 2025-01-20 - [CSP Readiness: Inline Scripts]
**Vulnerability:** Heavy use of inline JavaScript and `onclick` handlers in HTML files.
**Learning:** Inline scripts prevent the implementation of a strict Content Security Policy (CSP), leaving the application vulnerable to XSS attacks as `unsafe-inline` would be required.
**Prevention:** All JavaScript logic was consolidated into `assets/js/script.js`. Event listeners are now attached dynamically using `addEventListener`. Future development must strictly avoid inline scripts to maintain CSP compatibility.
