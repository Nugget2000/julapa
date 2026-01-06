## 2026-01-06 - Enforcing Strict CSP in Legacy Static Sites
**Vulnerability:** XSS risk due to widespread use of inline scripts and event handlers.
**Learning:** Static sites often rely heavily on inline JS for simplicity. Moving to a strict CSP requires not just moving code, but also robustly handling element existence checks since shared scripts might run on pages where certain elements (like popups) don't exist.
**Prevention:** Enforce `script-src 'self'` from the start. Use event delegation or existence checks (`if (element)`) when consolidating logic into a single file to avoid console errors.
