## 2025-01-01 - CSP Implementation in Static Sites
**Vulnerability:** Lack of Content Security Policy (CSP) and extensive use of inline scripts/event handlers.
**Learning:** In static sites without a build process/bundler, implementing strict CSP ('script-src self') requires manual refactoring of all inline JS to external files. This is often larger than a "50-line fix" but is necessary for real security.
**Prevention:** Start projects with external JS files. Avoid `onclick` attributes in HTML; use `addEventListener` from the start.
