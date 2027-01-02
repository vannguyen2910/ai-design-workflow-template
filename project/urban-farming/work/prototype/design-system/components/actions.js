// Actions
const Btn = (text, { href, onClick, variant = 'contained', disabled } = {}) => h(M.Button, { variant, fullWidth: true, size: 'large', 'aria-label': text, href, onClick, disabled, type: href ? undefined : onClick ? 'button' : 'submit' }, h('span', { className: 'btn-label' }, text));
const FloatingBtn = ({ label, onClick, href }) => h(M.Fab, { color: 'primary', 'aria-label': label, href, onClick }, h(Icon, { d: ICONS.plus }));
const ActionBar = ({ text, extra = '', onClick }) => h(M.Button, { variant: 'contained', fullWidth: true, size: 'large', onClick, 'aria-label': extra ? `${text}, including ${extra} extra` : text },
  text, extra ? h('span', { className: 'extra' }, extra) : null);
