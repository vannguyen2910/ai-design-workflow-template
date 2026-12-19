// The one order every screen reads (patterns/order-state.md).
const FEE = 3.9, TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when slots are real
const NEW = () => ({
  items: [{ name: 'Golden Potatoes', qty: 1, price: 20, img: 'img1' }, { name: 'Rainbow Chard', qty: 2, price: 2.5, img: 'img2' }],
  method: 'pickup', stall: 'Kreuzberg Market', address: '', note: '', date: '2026-07-20', time: '09:00', pay: 'card'
});
const STALLS = { 'Kreuzberg Market': 'Grimmstr. 10, 10967 Berlin', 'Hermannplatz Market': 'Hermannplatz 1, 10967 Berlin', 'Tempelhof Field Stall': 'Oderstr. 4, 12049 Berlin' };
const PAY = { card: 'Pay by card (Visa, Mastercard)',paypal: 'PayPal', bank: 'Bank account', cash: 'Cash at pick up' };
const load = k => JSON.parse(sessionStorage.getItem(k) || 'null');
const order = load('order') || NEW();
const save = () => sessionStorage.setItem('order', JSON.stringify(order));
const euro = n => '€' + n.toFixed(2).replace('.', ',');
const subtotal = o => o.items.reduce((s, i) => s + i.qty * i.price, 0);
const fee = o => o.method === 'delivery' ? FEE : 0;
const total = o => subtotal(o) + fee(o);
const when = o => new Date(o.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + o.time;
const place = o => o.method === 'delivery' ? o.address : `${o.stall}, ${STALLS[o.stall]}`;
const needItems = () => { if (!order.items.length) location.replace('cart.html'); };
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
