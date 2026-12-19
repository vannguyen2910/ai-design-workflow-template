# Urban Farm Prototype

Clickable prototype of the Cart to Payment flow. The full 16-screen version is in `archive/`.

## What it is for

- **Question:** can a buyer finish an order from the cart to Order placed on a first try, without asking anyone for help?
- **Who sees it:** course students, to learn the method (not a test with real buyers).
- **What they do next:** build their own prototype the same way. The demo order is in `docs/demo-script.md`.

## Run

```bash
python3 -m http.server 4341
```

Run it in this folder, then open http://localhost:4341/screens/cart.html

## Words

- **Screen:** what the person actually sees, with real content (`screens/cart.html`).
- **Template:** how one type of screen is arranged, without content (`templates/summary.js`).
- **Pattern:** how one user problem is solved and how it behaves (`patterns/delivery-choice.md`).

## Folders

| Folder | Answers |
|---|---|
| `AGENTS.md` | Index the AI reads first |
| `rules/` | The build rules, one file each |
| `design-system/` | What to use: tokens, fonts, components |
| `templates/` | Layout: `page.js` is the shell, `form.js` and `summary.js` are screen types |
| `KNOWN-GAPS.md` | What is not done |
| `patterns/` | How it behaves |
| `data/` | Data the screens share |
| `screens/` | The built screens (`screens/assets/` holds the map the library loads) |
| `assets/` | Images used in screens |
| `research/` | Test findings and project notes (older paths inside) |
| `archive/` | The two bundled HTML files |
