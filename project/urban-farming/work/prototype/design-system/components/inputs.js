// Inputs
const Radio = ({ name, value, checked, onChange, text, sub }) =>
  h('label', { className: 'tap', key: value },
    h('input', { type: 'radio', className: 'over', name, value, checked, onChange: () => onChange(value) }),
    h(DS.Radio, { checked, text1: text, sublabel: !!sub, text2: sub }));
const Field = ({ id, label, value, onChange, error, secret }) => {
  const [focus, setFocus] = React.useState(false);
  const shown = secret ? '•'.repeat(value.length) : value;
  return h('div', null,
    h('div', { className: 'field' },
      h('span', { 'aria-hidden': true }, h(DS.TextField, { value: !!value, state: focus ? 'focused' : 'enabled', text1: shown || label, text2: label, style: full })),
      h('input', { id, className: 'raw', value, type: secret ? 'password' : 'text', autoComplete: 'off', 'aria-label': label, 'aria-invalid': !!error, 'aria-describedby': error ? id + '-error' : undefined,
        onChange: e => onChange(e.target.value), onFocus: () => setFocus(true), onBlur: () => setFocus(false) })),
    h('span', { id: id + '-error', className: 'error', role: 'alert' }, error || ''));
};
const Checkbox = ({ id, checked, onChange, text, sub, disabled }) =>
  h('label', { className: 'tap' },
    h('input', { id, type: 'checkbox', className: 'over', checked, disabled, onChange: e => onChange(e.target.checked) }),
    h(DS.Checkbox, { checked, state: disabled ? 'disabled' : 'enabled', text1: text, subLabel: !!sub, text2: sub }));
const Toggle = ({ pressed, onChange, text }) =>
  h('button', { type: 'button', className: 'tap fit', 'aria-pressed': pressed, 'aria-label': text, onClick: () => onChange(!pressed) },
    h('span', { 'aria-hidden': true }, h(DS.ToggleButton, { label2: text, icon: false, color: 'primary', checked: pressed })));
const SearchField = ({ id, label, value, onChange }) => {
  const [focus, setFocus] = React.useState(false);
  return h('div', { className: 'field' },
    h('span', { 'aria-hidden': true }, h(DS.Search, { text1: value || label, value: value ? 'true' : 'false', state: focus ? 'focused' : 'enabled', style: full })),
    h('input', { id, className: 'raw search', type: 'search', value, 'aria-label': label,
      onChange: e => onChange(e.target.value), onFocus: () => setFocus(true), onBlur: () => setFocus(false) }));
};
const Stepper = ({ label, value, min = 1, max = 99, onChange }) => {
  const step = (by, name, off) => h('button', { type: 'button', className: by < 0 ? 'step start' : 'step end', 'aria-label': `${name} ${label}`, disabled: off, onClick: () => onChange(value + by) });
  return h('div', { className: 'stepper', role: 'group', 'aria-label': 'Quantity of ' + label },
    h('span', { 'aria-hidden': true }, h(DS.Counting, { text1: String(value) })),
    h('span', { className: 'sr', 'aria-live': 'polite' }, value),
    step(-1, 'Decrease', value <= min), step(1, 'Increase', value >= max));
};
