# Urban Farm Prototype

Clickable prototype of the Cart to Payment flow. The full 16-screen version is in `archive/`.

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
