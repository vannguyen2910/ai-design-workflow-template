// Confirmation: the thing is done; show the code to present and the facts to remember.
// Areas: one h1, one big card (code, information rows, map), then more cards, one action.
// Not for: steps still to take (use form); a list of past items (use browse).
// Required: heading. Optional: codeTitle, code (image url), infoTitle, info [[label, value]], map, action, children.
// Example: e2e-high-level-flow/urban-farm/screens/placed.html
const Confirmation = ({ heading, codeTitle, code, infoTitle, info = [], map, action, children }) =>
  h(Summary, { heading, action },
    Card(codeTitle ? h('h2', { className: 'sect' }, codeTitle) : null, code ? h('img', { className: 'qr', src: code, alt: codeTitle || 'Code' }) : null,
      infoTitle ? Head(infoTitle) : null, ...info.flatMap(([k, v], n) => [n ? h(Line, { key: 'l' + n }) : null, KV(k, v)]), map),
    children);
