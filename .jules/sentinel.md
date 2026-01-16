## 2025-05-24 - Inline Script Refactoring
**Vulnerability:** Heavy reliance on inline scripts and `onclick` handlers prevented the implementation of a strict Content Security Policy (CSP).
**Learning:** Legacy static sites often mix presentation and logic. Refactoring requires careful check of element existence since a single script file is often shared across multiple pages with different DOM structures.
**Prevention:** Enforce "Javascript in .js files only" rule from the start. Use `DOMContentLoaded` and defensive null-checks for elements.
