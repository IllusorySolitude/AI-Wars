# What broke?

A mystery game for AI Wars. The player sees a collapsed structure and three clues, questions four witnesses played by Claude, and names the cause before running out of questions. Two witnesses lie.

**Spoilers:** `cases/` holds the full solution. Play first.

- `index.html`, `game.js`, `art.js`: the page
- `cases/wedding-cake.js`: the case, with what each witness knows and hides
- `engine.js`: witness instructions and scoring, usable from the page or from Node

The witnesses only answer when the page runs as a Claude artifact with the `sample` capability. Opened as a local file, the page loads but nobody can be questioned.

Test: `node --test what-broke/test/engine.test.js`
