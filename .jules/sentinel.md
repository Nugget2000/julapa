## 2026-01-07 - CSP Implementation in Static Sites
**Vulnerability:** Lack of Content Security Policy (CSP) and heavy use of inline scripts/event handlers.
**Learning:** Static sites often rely on inline JS for simplicity, but this makes them vulnerable to XSS. Refactoring to external scripts enables strict CSP without breaking functionality.
**Prevention:** Always use external scripts. Implement CSP early: `default-src 'self'; script-src 'self';`. Allow `unsafe-inline` for styles only if necessary (e.g., dynamic animations).
