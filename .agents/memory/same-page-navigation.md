---
name: Same-page navigation
description: Navigation convention for links that move between static sections of the storefront.
---

Use native fragment anchors for CTAs that only navigate to a static section on the same page. Keep scripted scrolling for controls that must also update filters, drawers, or other application state.

**Why:** Native anchors are more reliable across embedded preview browsers and preserve expected keyboard, URL, and fallback behavior.

**How to apply:** Give the destination a stable id and use an href fragment from simple section links. Add JavaScript only when navigation must be coordinated with a state change.