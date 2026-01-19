## 2026-01-19 - CSP Implementation via External Scripts
**Vulnerability:** Inline JavaScript `<script>` blocks and `onclick` attributes in `index.html` and `gdpr.html` prevented the implementation of a strict Content Security Policy (CSP), exposing the application to Cross-Site Scripting (XSS) attacks.
**Learning:** Legacy static sites often rely heavily on inline event handlers. Consolidating logic into a single external script requires careful defensive coding (null checks) because the script runs on multiple pages with different DOM elements.
**Prevention:** Always start new projects with a strict CSP that disallows `unsafe-inline`. For existing projects, prioritize extracting inline scripts to external files and using `addEventListener`.
