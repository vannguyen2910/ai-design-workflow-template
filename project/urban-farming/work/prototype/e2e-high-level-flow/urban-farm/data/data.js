// The one order every screen reads (e2e-high-level-flow/urban-farm/patterns/order-state.md).
const FEE = 3.9, TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when slots are real
// The sample order: for ?demo links, the Design System page and the tests. A new buyer starts with an empty cart.
const NEW = () => ({
  items: [{ name: 'Golden Potatoes', qty: 1, price: 20, img: 'img1', bag: 'My bag' }, { name: 'Rainbow Chard', qty: 2, price: 2.5, img: 'img2', bag: 'My bag' }],
  bags: ['My bag'],
  method: 'pickup', stall: 'Kreuzberg Market', address: '', note: '', date: '2026-07-20', time: '09:00', pay: 'card'
});
const STALLS = { 'Kreuzberg Market': 'Grimmstr. 10, 10967 Berlin', 'Hermannplatz Market': 'Hermannplatz 1, 10967 Berlin', 'Tempelhof Field Stall': 'Oderstr. 4, 12049 Berlin' };
const PAY = { card: 'Pay by card (Visa, Mastercard)', paypal: 'PayPal', bank: 'Bank account' };
// Session state lives under this prototype's own prefix, so prototypes in one tab never share an order.
const NS = 'urban-farm';
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
const reset = () => Object.keys(sessionStorage).filter(k => k.startsWith(NS + ':')).forEach(k => sessionStorage.removeItem(k));
// From the step list on prototypes.html: ?start clears everything, ?demo fills in what a later screen needs.
const asked = new URLSearchParams(location.search), demo = asked.has('demo');
if (asked.has('start')) reset();
if (demo && !load('placed')) put('placed', { ...NEW(), id: 'UF-1001' });
if (demo && !load('order')?.items.length) put('order', NEW()); // saved, so the next screen still has it
const order = load('order') || { ...NEW(), items: [] };
const save = () => put('order', order);
const euro = n => '€' + n.toFixed(2).replace('.', ',');
const subtotal = o => o.items.reduce((s, i) => s + i.qty * i.price, 0);
const fee = o => o.method === 'delivery' ? FEE : 0;
const total = o => subtotal(o) + fee(o);
const when = o => new Date(o.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + o.time;
const place = o => o.method === 'delivery' ? o.address : `${o.stall}, ${STALLS[o.stall]}`;
// Catalog, bags, account and subscription (the screens before and after the checkout).
const FARMS = {
  'Grünzeug Hermann': { hours: 'Monday to Saturday, 09:00 to 20:00', address: 'Hermannplatz 1, 10967 Berlin' },
  'Havelland Collective': { hours: 'Monday to Friday, 08:00 to 18:00', address: 'Grimmstr. 10, 10967 Berlin' }
};
const [GH, HC] = Object.keys(FARMS);
// When and where each stall sells (sample data). days: 0 = Sunday; pin = [left %, top %, number on the map].
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const STALL_INFO = {
  'Kreuzberg Market': { days: [1, 4], from: '09:00', to: '14:00', km: 0.4, farms: [GH, HC], pin: [30, 36, 1] },
  'Hermannplatz Market': { days: [2, 5], from: '16:00', to: '20:00', km: 0.9, farms: [GH], pin: [53, 58, 2] },
  'Tempelhof Field Stall': { days: [6, 0], from: '10:00', to: '16:00', km: 2.4, farms: [HC], pin: [82, 76, 3] }
};
const dayOf = iso => new Date(iso + 'T00:00Z').getUTCDay();
const STALL_TIMES = { 'Open today': s => s.days.includes(dayOf(TODAY)), 'After work': s => s.to >= '19:00', 'Weekend': s => s.days.some(d => d === 0 || d === 6) };
const nextOpen = name => { const d = new Date(TODAY + 'T00:00Z'); while (!STALL_INFO[name].days.includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };
const CATALOG = [
  ['Harvest of the week', [
    { name: 'Bunched Beetroot', sub: 'Predominantly firm-cooking', price: 20, badge: 'In season', img: 'img2', farm: GH },
    { name: 'Golden Potatoes', sub: 'Mealy', price: 20, badge: 'In season', img: 'img1', farm: HC },
    { name: 'Pointed Cabbage', sub: 'Tender, sweet', price: 20, img: 'img2', farm: GH }]],
  ['Salads and leaf vegetables', [
    { name: 'Baby Salad Mix', sub: 'Tender, ready to toss', price: 20, badge: '10% off', img: 'img1', farm: GH },
    { name: 'Wild Rocket', sub: 'Peppery and fresh', price: 20, badge: 'In season', img: 'img2', farm: HC },
    { name: 'Spinach', sub: 'Soft leaves', price: 20, img: 'img1', farm: GH }]],
  ['Root vegetables', [
    { name: 'Lady Blue Carrot', sub: 'Sweet, snappy, in season', price: 20, img: 'img2', farm: HC },
    { name: 'Radishes', sub: 'Crisp and peppery', price: 20, img: 'img1', farm: GH },
    { name: 'Parsnips', sub: 'Nutty, earthy', price: 20, img: 'img2', farm: HC }]]
];
const PRODUCTS = CATALOG.flatMap(([, list]) => list);
const productByName = n => PRODUCTS.find(p => p.name === n);
const SIZES = { S: ['1 to 2 people', 16], M: ['2 to 3 people', 24], L: ['4 to 6 people', 34] }; // [who, price per week]
const SINGLE_FACTOR = 1.1; // a one-off bag costs 10% more than the weekly price
const CONTENTS = [['Pumpkin', '300 g'], ['Onions', '200 g'], ['Beetroot', '500 g'], ['Potatoes', '200 g'], ['Carrots', '500 g'], ['Pointed Cabbage', '200 g']];
const EXTRAS = [['12 Eggs', 10], ['1 Wood-fired Oven Bread', 5], ['200 g Farmer Cheese', 15]];
const NEXT_DELIVERY = 'Monday, 3 August, 2026';
const HOME_HREFS = ['home.html', 'explore.html', 'activities.html', '#', 'cart.html']; // the bottom bar: Favourite is not built
const bagNames = o => [...new Set([...(o.bags || []), ...o.items.map(i => i.bag).filter(Boolean)])];
const inBag = (o, b) => o.items.filter(i => i.bag === b);
const bagSum = (o, b) => inBag(o, b).reduce((s, i) => s + i.qty * i.price, 0);
const unitPrice = (p, unit) => unit === 'piece' ? +(p.price / 8).toFixed(2) : p.price; // shortcut: a piece is an eighth of a kilo, use real weights when known
const addItem = (o, p, { bag, qty = 1, unit = 'kg' }) => {
  const same = o.items.find(i => i.name === p.name && i.bag === bag && i.unit === unit);
  if (same) same.qty += qty; else o.items.push({ name: p.name, qty, price: unitPrice(p, unit), img: p.img, bag, unit });
  if (!(o.bags || []).includes(bag)) o.bags = [...(o.bags || []), bag];
};
const newBagName = o => { let n = bagNames(o).length + 1; while (bagNames(o).includes('Bag ' + n)) n++; return 'Bag ' + n; };
const addCurated = (o, { size, plan, qty, extras = [] }) => {
  const week = SIZES[size][1];
  o.items = o.items.filter(i => !i.curated && !i.extra);
  o.items.push({ name: 'Late Summer Harvest', qty, price: plan === 'sub' ? week : +(week * SINGLE_FACTOR).toFixed(2), img: 'img1', curated: true, plan, size });
  extras.forEach(([name, price]) => o.items.push({ name, qty: 1, price, img: 'img2', extra: true }));
};
const user = () => load('user');
const orders = () => load('placed') ? [load('placed')] : [];
// An active subscription is a placed order that holds a weekly bag; pause and cancel are kept apart in 'sub'.
const subscription = () => { const it = (load('placed') || { items: [] }).items.find(i => i.plan === 'sub'); const st = (load('sub') || {}).status || 'active';
  return it && st !== 'cancelled' ? { size: it.size, price: it.price, status: st } : null; };
const needItems = () => { if (!order.items.length) location.replace('cart.html'); };
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
