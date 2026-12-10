---
name: Auto-dismiss panels
description: State rule for transient panels that pause their close timer during interaction.
---

Transient panels that pause auto-dismiss while hovered or focused must reset that paused state when they close and before every reopen.

**Why:** A panel can unmount while still focused or hovered, so leave/blur handlers may never run. The next opening then inherits a paused timer and remains visible indefinitely.

**How to apply:** Whenever a toast, mini-cart, or temporary drawer has pause-on-interaction behavior, clear the pause flag in every close action and immediately before opening it again.