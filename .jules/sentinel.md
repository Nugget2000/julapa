## 2024-01-20 - Defense in Depth: Removing Inline Scripts
**Vulnerability:** Extensive use of inline `<script>` blocks and `onclick` attributes in HTML.
**Learning:** Inline scripts prevent the implementation of a strict Content Security Policy (CSP), making the application more vulnerable to XSS attacks. They also scatter logic, making it harder to audit security behavior.
**Prevention:** Consolidate all JavaScript logic into external files (e.g., `assets/js/script.js`). Use `document.addEventListener('DOMContentLoaded', ...)` to initialize logic and attach event listeners dynamically. This enables future CSP implementation (e.g., `script-src 'self'`).
