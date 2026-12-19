// Form template: the person types or chooses, then submits once.
// Areas: one h1, cards of inputs, one submit button.
// Not for: only reading information (use summary).
// Required: heading, button, onSubmit, at least one input as a child.
// Example: e2e-high-level-flow/urban-farm/screens/payment.html
// Plain white page, like the design: groups instead of cards, no visible h1 (the first group heading names the screen).
const Form = ({ heading, button, onSubmit, plain = true, hero, children }) => {
  React.useEffect(() => { document.body.classList.toggle('plain', plain); }, [plain]);
  return h('form', { onSubmit, noValidate: true }, hero, h('h1', { className: plain ? 'sr' : undefined }, heading), children, Btn(button));
};
