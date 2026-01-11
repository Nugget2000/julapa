## 2025-10-26 - Inline Scripts and CSP
**Vulnerability:** Heavy use of inline scripts and `onclick` handlers prevented the implementation of a Content Security Policy (CSP).
**Learning:** Static sites often accumulate inline JavaScript for quick effects (like snowfall or popups), which becomes a security liability.
**Prevention:** Always start with a separate JS file and strict CSP from day one, even for simple static sites. Use `DOMContentLoaded` and event listeners instead of inline handlers.