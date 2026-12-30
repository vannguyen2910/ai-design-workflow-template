// Inputs
const Radio = ({ name, value, checked, onChange, text, sub }) =>
  h(M.FormControlLabel, { key: value, className: 'choice', control: h(M.Radio, { name, value, checked, onChange: () => onChange(value) }),
    label: h('span', null, h(M.Typography, { variant: 'subtitle1', component: 'span', display: 'block' }, text), sub ? h(M.Typography, { variant: 'caption', color: 'text.secondary', component: 'span', display: 'block' }, sub) : null) });
const Field = ({ id, label, value, onChange, error, secret }) =>
  h('div', null,
    h(M.TextField, { id, label, value, fullWidth: true, type: secret ? 'password' : 'text', error: !!error, autoComplete: 'off', onChange: e => onChange(e.target.value),
      inputProps: { 'aria-describedby': error ? id + '-error' : undefined } }),
    h('span', { id: id + '-error', className: 'error', role: 'alert' }, error || ''));
const Checkbox = ({ id, checked, onChange, text, sub, disabled }) =>
  h(M.FormControlLabel, { className: 'choice', disabled, control: h(M.Checkbox, { id, checked, onChange: e => onChange(e.target.checked) }),
    label: h('span', null, h(M.Typography, { variant: 'subtitle1', component: 'span', display: 'block' }, text), sub ? h(M.Typography, { variant: 'caption', color: 'text.secondary', component: 'span', display: 'block' }, sub) : null) });
const Toggle = ({ pressed, onChange, text }) => h(M.ToggleButton, { value: text, selected: pressed, color: 'primary', size: 'small', 'aria-label': text, onChange: () => onChange(!pressed) }, text);
const SearchField = ({ id, label, value, onChange }) => h(M.TextField, { id, type: 'search', value, placeholder: label, fullWidth: true, size: 'small', onChange: e => onChange(e.target.value),
  inputProps: { 'aria-label': label }, InputProps: { sx: { borderRadius: '2rem', bgcolor: 'common.white' }, startAdornment: h(M.InputAdornment, { position: 'start' }, h(Icon, { d: ICONS.search })) } });
const Stepper = ({ label, value, min = 1, max = 99, onChange }) => h('div', { className: 'stepper', role: 'group', 'aria-label': 'Quantity of ' + label },
  h(M.IconButton, { 'aria-label': `Decrease ${label}`, disabled: value <= min, onClick: () => onChange(value - 1) }, h(Icon, { d: ICONS.minus })),
  h(M.Typography, { variant: 'subtitle2', component: 'span', 'aria-live': 'polite', className: 'count' }, value),
  h(M.IconButton, { 'aria-label': `Increase ${label}`, disabled: value >= max, onClick: () => onChange(value + 1) }, h(Icon, { d: ICONS.plus })));
