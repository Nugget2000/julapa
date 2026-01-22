# Sentinel Journal

## 2025-05-15 - Static Site CSP Implementation
**Vulnerability:** Inline JavaScript execution allowed XSS risks.
**Learning:** Legacy static sites often rely heavily on inline scripts and styles.
**Prevention:** Implemented strict `script-src` CSP by refactoring inline JS to `assets/js/script.js`, while permitting `unsafe-inline` for `style-src` to preserve existing design without full CSS refactor.
