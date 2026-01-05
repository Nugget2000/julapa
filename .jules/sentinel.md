## 2026-01-05 - [CSP Implementation & Inline Script Removal]
**Vulnerability:** Use of inline JavaScript and `onclick` attributes in HTML files.
**Learning:** Inline scripts prevent the implementation of a strict Content Security Policy (CSP), making the application vulnerable to XSS attacks.
**Prevention:** All JavaScript logic must be externalized to `.js` files. Event listeners should be used instead of inline event attributes. A CSP meta tag should be added to restrict script sources to `'self'`.
