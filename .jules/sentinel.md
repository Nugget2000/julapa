## 2026-01-14 - Inline JavaScript Refactoring
**Vulnerability:** Extensive use of inline scripts and `onclick` handlers in HTML, requiring unsafe CSP settings.
**Learning:** Legacy static sites often rely heavily on inline JS for interactivity. Refactoring to a centralized script file requires careful handling of element existence checks (e.g., checking if `campaign-popup` exists before adding listeners) because the script runs on all pages.
**Prevention:** Enforce a strict "No Inline Script" policy from the start. Use `DOMContentLoaded` and event delegation or specific element checks in a single entry point script.
