# Urban Farm Prototype

Showcase and prototypes for the Urban Farm course demo. Two pages: `showcase/kit.html` (the One View, the templates, every screen, and how to copy the kit) and `showcase/prototypes.html` (each prototype, built from a user flow). The built prototype is the checkout flow (Cart to Order placed). The full 16-screen version is in `archive/`.

## What it is for

- **Question:** can a buyer finish an order from the cart to Order placed on a first try, without asking anyone for help?
- **Who sees it:** course students, to learn the method (not a test with real buyers).
- **What they do next:** build their own prototype the same way. The demo order is in `docs/demo-script.md`.

## Run

```bash
python3 -m http.server 4341
```

Run it in this folder, then open http://localhost:4341/showcase/kit.html or http://localhost:4341/showcase/prototypes.html (the checkout prototype starts at http://localhost:4341/e2e-high-level-flow/urban-farm/screens/cart.html?demo).

## Words

- **Screen:** what the person actually sees, with real content (`e2e-high-level-flow/urban-farm/screens/cart.html`).
- **Template:** how one type of screen is arranged, without content (`templates/summary.js`).
- **Pattern:** how one user problem is solved and how it behaves (`patterns/navigation.md`).

## Folders

| Folder | Answers |
|---|---|
| `AGENTS.md` | Index the AI reads first |
| `rules/` | The build rules, one file each |
| `design-system/` | What to use: tokens, fonts, components |
| `templates/` | Layout: `page.js` is the shell, `form.js` and `summary.js` are screen types |
| `docs/KNOWN-GAPS.md` | What is not done |
| `patterns/` | How it behaves |
| `showcase/` | The two pages students open (`kit.html`, `prototypes.html`); `prototypes.html?p=<id>` shows one prototype per page, with its steps (`walk` in `manifest.js`) beside the phone; `manifest.js` lists the templates and prototypes |
| `tools/` | `new-prototype.js` makes the folder for the next prototype |
| `e2e-high-level-flow/<name>/` | One folder per prototype: `flow.md`, `data/data.js`, `screens/` (`screens/assets/` holds the map the library loads) |
| `opportunity-journeys/<name>/` | One folder per opportunity: the same files, plus `process-map.json` and the `process-map.html` drawn from it |
| `opportunity-journeys/home-frame.js` | The Home every journey starts and ends on, one for buyers and one for farmers |
| `assets/` | Images used in screens |
| `research/` | Test findings and project notes (older paths inside) |
| `archive/` | The two bundled HTML files |

## Add a prototype

```bash
node tools/new-prototype.js <name> "<the question it answers>"
```

It makes `e2e-high-level-flow/<name>/` and adds it to `showcase/manifest.js`. Write `flow.md` from `docs/user-flow.md` first, then build one screen at a time from the One View. `node design-system/tests/check.js` fails when a screen, the manifest and `flow.md` disagree.
