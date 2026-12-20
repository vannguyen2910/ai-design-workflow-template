// Intro: the first thing a new person sees; one picture, a few reasons, one way in.
// Areas: a hero card, short reason cards, one main button, an optional skip link.
// Not for: collecting details (use form); anything after the person is signed in.
// Required: heading, hero (HeroCard props), action. Optional: reasons [[title, text]], skip { href, title, text }.
// Example: e2e-high-level-flow/urban-farm/screens/onboarding.html
const Intro = ({ heading, hero, reasons = [], action, skip }) =>
  h(Summary, { heading, quiet: true, action }, h(HeroCard, hero),
    reasons.map(([t, s]) => h(React.Fragment, { key: t }, Card(Head(t, s)))),
    skip ? LinkCard(skip.href, Head(skip.title, skip.text)) : null);
