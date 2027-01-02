// Content
const ItemList = o => o.items.map(i => h('div', { className: 'item', key: Object.entries(i).filter(([k]) => k !== 'qty').join() },
  h('img', { src: `${ROOT}assets/images/${i.img}.jpeg`, alt: '' }),
  h('div', null, h('strong', null, i.name), h('div', { className: 'muted' }, 'Qty: ' + i.qty)),
  h('strong', null, euro(i.qty * i.price))));
const SumList = o => [KV('Subtotal', euro(subtotal(o))), fee(o) ? KV('Fee', euro(fee(o))) : null, h(Line, { key: 'l' }), KV('Total', euro(total(o)))];
// A map with round marks. pins = [[left %, top %, number?], ...]; one centred mark by default. A number ties the mark to a list below.
const MapImg = ({ pins = [[50, 50]] } = {}) => h('div', { className: 'mapwrap' }, h('img', { className: 'map', src: 'assets/map-plain.png', alt: 'Map' }), // the image sits next to each screen
  ...pins.map(([x, y, n], i) => h('span', { key: i, className: 'pin', 'aria-hidden': true, style: { left: x + '%', top: y + '%' } }, n || h(Icon, { d: ICONS.store }))));
// A card with a full-width image on top, then a title and rows that each start with an icon.
const InfoTile = ({ image, title, rows = [] }) => h('div', { className: 'card tile info' }, h('img', { className: 'cover', src: image, alt: '' }), h('strong', null, title),
  ...rows.map(([icon, text]) => h('div', { className: 'withicon', key: text }, h(Icon, { d: ICONS[icon] }), text)));
// A dark highlighted card with a photo, a title, a line of text and room for actions.
const HeroCard = ({ image, alt, flag, title, text, children }) => h('section', { className: 'herocard' },
  h('div', { className: 'herophoto' }, h(Photo, { src: image, alt, ratio: '1:1' }), flag ? h('span', { className: 'flag' }, flag) : null),
  h('h2', null, title), text ? h('p', null, text) : null, children);
const Tag = ({ text, color }) => h(M.Chip, { label: text, size: 'small', color: color || 'default', variant: 'outlined' });
const Notice = ({ severity, text }) => h('div', { role: severity === 'error' ? 'alert' : 'status' }, h(M.Alert, { severity, icon: false }, text));
const Photo = ({ src, alt, ratio = '1:1' }) => {
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => { setBroken(false); const i = new Image(); i.onerror = () => setBroken(true); i.src = src; }, [src]);
  return h('div', { className: 'photo', role: 'img', 'aria-label': alt, style: { aspectRatio: ratio.replace(':', ' / '), backgroundImage: `url("${src}")` } }, broken ? h('span', { 'aria-hidden': true }, alt) : null);
};
const media = item => h('div', { className: 'media' }, h(Photo, { src: `${ROOT}assets/images/${item.img}.jpeg`, alt: item.name }));
const ListItem = ({ item, detail = '', onQty }) => h('div', { className: 'item' }, media(item),
  h('div', null, h('strong', null, item.name), detail ? h('div', { className: 'muted' }, detail) : null, onQty ? h(Stepper, { label: item.name, value: item.qty, onChange: onQty }) : null),
  h('strong', null, euro(item.qty * item.price)));
const MediaCard = ({ item, detail = '', description = '', href }) => h('a', { className: 'card link item', href, 'aria-label': `${item.name}, ${euro(item.price)}` }, media(item),
  h('div', null, h('strong', null, item.name), detail ? h('div', { className: 'muted' }, detail) : null, description ? h('div', { className: 'muted' }, description) : null), h('strong', null, euro(item.price)));
const Meta = ({ title, sub }) => h('div', { className: 'head' }, h(M.Typography, { variant: 'subtitle2', component: 'div' }, title), sub ? h(M.Typography, { variant: 'body2', color: 'text.secondary', component: 'div' }, sub) : null);
const Shelf = ({ heading, children }) => h('section', { className: 'shelf', 'aria-label': heading, tabIndex: 0 }, h(M.Typography, { variant: 'subtitle1', fontWeight: 700 }, heading),
  h('div', { className: 'row' }, React.Children.toArray(children).map((c, i) => h('div', { key: i, className: 'cell' }, c))));
const EventCard = ({ title, details, price, tag, onJoin }) => h(M.Card, { variant: 'outlined' }, h(M.CardContent, null,
  tag ? h(Tag, { text: tag }) : null, h(M.Typography, { variant: 'subtitle1', fontWeight: 700 }, title), h(M.Typography, { variant: 'body2', color: 'text.secondary' }, details), h(M.Typography, { variant: 'subtitle2' }, price)),
  h(M.CardActions, null, h(M.Button, { variant: 'contained', size: 'small', 'aria-label': 'Join ' + title, onClick: onJoin }, 'Join')));
// A tile for a horizontal shelf: cover photo, optional flag, title, detail, then price and a round add mark.
const TileCard = ({ item, detail, extra, href, flag }) => h('a', { className: 'card link tile', href, 'aria-label': `${item.name}, ${euro(item.price)}` },
  h('div', { className: 'tilephoto' }, h('img', { className: 'cover', src: `${ROOT}assets/images/${item.img}.jpeg`, alt: '' }), flag ? h('span', { className: 'flag' }, flag) : null),
  h('strong', null, item.name), detail ? h('div', { className: 'muted' }, detail) : null, extra ? h('div', { className: 'withicon' }, h(Icon, { d: ICONS.pin }), extra) : null,
  h('div', { className: 'pick' }, h('strong', { className: 'green' }, euro(item.price)), h('span', { className: 'plus' }, h(Icon, { d: ICONS.plus }))));
