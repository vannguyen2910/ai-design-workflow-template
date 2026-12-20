// Hero home: one highlighted offer first, then sections the person scrolls.
// Areas: one h1, a HeroCard, then sections (title, optional text, content or a sideways shelf).
// Not for: facts and one next step (use summary); typing or choosing (use form).
// Required: heading, hero (HeroCard props). Optional: heroChildren, sections [{ title, text, content, scroll }], children.
// Example: e2e-high-level-flow/urban-farm/screens/home.html
const HeroHome = ({ heading, hero, heroChildren, sections = [], children }) =>
  h(Summary, { heading }, h(HeroCard, hero, heroChildren), children,
    sections.map(s => h('div', { className: 'sect2', key: s.title }, Head(s.title, s.text), s.scroll ? h('div', { className: 'hscroll' }, s.content) : s.content)));
