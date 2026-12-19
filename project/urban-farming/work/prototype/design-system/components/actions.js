// Actions
const face = text => h('span', { 'aria-hidden': true, className: 'wrap' }, h(DS.Button, { variant: 'contained', color: 'primary', text1: text, style: full }));
const Btn = (text, { href, onClick } = {}) => h(href ? 'a' : 'button', { className: 'tap', href, onClick, type: href ? undefined : onClick ? 'button' : 'submit', 'aria-label': text }, face(text));
const FabBtn = ({ label, onClick, href }) => h(href ? 'a' : 'button', { className: 'tap fit', href, onClick, type: href ? undefined : 'button', 'aria-label': label },
  h('span', { 'aria-hidden': true }, h(DS.Fab, { color: 'primary', icon: h(DS.Plus2) })));
const BuyBar = ({ text, extra = '', onClick }) => h('div', { className: 'field' },
  h('span', { 'aria-hidden': true, className: 'wrap' }, h(DS.ActionBottomBar, { text1: text, extra, style: full })),
  h('button', { type: 'button', className: 'over', onClick, 'aria-label': extra ? `${text}, including ${extra} extra` : text }));
