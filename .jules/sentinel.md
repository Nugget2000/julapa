## 2026-01-10 - Content Security Policy (CSP) Implementation
**Vulnerability:** Inline scripts and event handlers (XSS risk) were prevalent, and no CSP was present.
**Learning:** Legacy static sites often rely heavily on inline JS for interactivity. Consolidating this logic is a prerequisite for CSP.
**Prevention:** Enforce strict CSP in all new projects. Use `script-src 'self'` and avoid inline handlers.