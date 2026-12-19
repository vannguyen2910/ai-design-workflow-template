// Content and products. ItemRow, ProductCard, Shelf and BuyBar need ../library/patch-library.js.
const Items = o => o.items.map(i => h('div', { className: 'item', key: i.name },
  h('img', { src: `${ROOT}assets/images/${i.img}.jpeg`, alt: '' }),
  h('div', null, h('strong', null, i.name), h('div', { className: 'muted' }, 'Qty: ' + i.qty)),
  h('strong', null, euro(i.qty * i.price))));
const Totals = o => [KV('Subtotal', euro(subtotal(o))), fee(o) ? KV('Delivery fee', euro(fee(o))) : null, h(Line, { key: 'l' }), KV('Total', euro(total(o)))];
const MapImg = () => h(DS.MapView, { style: full }); // library loads assets/map-plain.png next to the screen
const Tag = ({ text, color }) => h('div', { className: 'wrap' }, h(DS.Label, { label2: text, color, variant: 'soft' }));
const Notice = ({ severity, text }) => h('div', { role: severity === 'error' ? 'alert' : 'status' },
  h(DS.Alert, { severity, text2: text, close: false, style: full }));
const Meta = ({ title, sub }) => h('div', { className: 'wrap' }, h(DS.Metadata, { text1: title, text2: sub, subheading: !!sub, style: full }));
const Photo = ({ src, alt, ratio = '1:1' }) => {
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => { setBroken(false); const i = new Image(); i.onerror = () => setBroken(true); i.src = src; }, [src]);
  return h('div', { className: 'photo', role: 'img', 'aria-label': alt, style: { ...full, aspectRatio: ratio.replace(':', ' / ') } },
    h(DS.Image, { aspectRatio: ratio, style: { ...full, height: '100%', backgroundImage: `url("${src}")`, backgroundSize: 'cover' } }),
    broken ? h('span', { 'aria-hidden': true }, alt) : null);
};
const EventCard = ({ title, details, price, tag, onJoin }) => h(DS.VerticalCard, {
  variant: 'event', eventTitle: title, eventDetails: details, eventPrice: price, tagLabel: tag, showTag: !!tag, style: full,
  joinButton: h('button', { type: 'button', className: 'tap fit', 'aria-label': 'Join ' + title, onClick: onJoin },
    h('span', { 'aria-hidden': true }, h(DS.Button, { variant: 'contained', color: 'primary', size: 'm', text1: 'Join' }))) });
const media = item => h('div', { className: 'media' }, h(Photo, { src: `${ROOT}assets/images/${item.img}.jpeg`, alt: item.name }));
const ItemRow = ({ item, detail = '', onQty }) => {
  const count = onQty ? h(Stepper, { label: item.name, value: item.qty, onChange: onQty }) : null;
  return h('div', { className: 'wrap' }, h(DS.HorizontalItem, { media: media(item), title: item.name, detail, description: '',
    price: euro(item.qty * item.price), action: !!onQty, icon1: count, style: full }));
};
const ProductCard = ({ item, detail = '', description = '', href }) => h('div', { className: 'field wrap' },
  h(DS.HorizontalCard, { media: media(item), title: item.name, detail, description, meta: euro(item.price), buttonText: 'View', style: full }),
  h('a', { className: 'over', href, 'aria-label': `${item.name}, ${euro(item.price)}` }));
const Shelf = ({ heading, children }) => h('section', { className: 'shelf', 'aria-label': heading, tabIndex: 0 },
  h(DS.CardSlider, { text1: heading, items: React.Children.toArray(children) }));
