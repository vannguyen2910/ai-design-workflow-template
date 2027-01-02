// The data every screen of this journey reads (rules/data-and-content.md). Everything below is invented sample data.
const NS = 'perceived-value', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when the data is real
const NEW = () => ({ items: [], event: '' });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), event: 'tomatoes' };
const asked = new URLSearchParams(location.search), demo = asked.has('demo'), start = asked.has('start');
const order = demo ? DEMO : start ? NEW() : load('order') || NEW();
const save = () => put('order', order);
if (demo || start) save();
// Sends the person back when the answer this screen needs is missing; false when it did.
const needs = (key, file) => { if (order[key]) return true; location.replace(file); return false; };
const euro = n => (n < 0 ? '-' : '') + '€' + Math.abs(n).toFixed(2).replace('.', ',');
const cents = n => Math.round(n * 100) / 100;
const dateText = iso => new Date(iso + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const PRODUCTS = [
  { id: 'tomatoes', name: 'Vine Tomatoes', sub: 'Sweet, for salads', price: 6.5, picked: '2026-07-17', km: 12, farm: 'Havelland Collective', how: 'Grown in soil, picked ripe by hand.' },
  { id: 'lettuce', name: 'Butterhead Lettuce', sub: 'Soft, mild leaves', price: 2.2, picked: '2026-07-17', km: 3, farm: 'Grünzeug Hermann', how: 'Grown outdoors, cut in the morning.' },
  { id: 'beans', name: 'Green Beans', sub: 'Crisp, for cooking', price: 7, picked: '2026-07-16', km: 12, farm: 'Havelland Collective', how: 'Grown outdoors, picked by hand in small batches.' },
  { id: 'potatoes', name: 'New Potatoes', sub: 'Firm-cooking', price: 3.5, picked: '2026-07-13', km: 3, farm: 'Grünzeug Hermann', how: 'Dug by hand and sold unwashed.' },
].map((p, n) => ({ ...p, img: 'img' + (n % 2 + 1) }));
const FARMS = { 'Grünzeug Hermann': { hours: 'Monday to Saturday, 09:00 to 20:00', address: 'Hermannplatz 1, 10967 Berlin' }, 'Havelland Collective': { hours: 'Monday to Friday, 08:00 to 18:00', address: 'Grimmstr. 10, 10967 Berlin' } };
const EVENTS = [
  { id: 'tomatoes', title: 'Tomato tasting', day: 'Saturday', date: '2026-07-25', time: '11:00 to 13:00', place: 'Kreuzberg Market', address: 'Grimmstr. 10, 10967 Berlin', pin: [30, 36] },
  { id: 'harvest', title: 'Harvest day', day: 'Saturday', date: '2026-08-01', time: '10:00 to 12:00', place: 'Tempelhof Field Stall', address: 'Oderstr. 4, 12049 Berlin', pin: [82, 76] },
];
const age = iso => Math.round((new Date(TODAY) - new Date(iso)) / 864e5);
const pickedText = iso => ['Picked today', 'Picked yesterday'][age(iso)] || `Picked ${age(iso)} days ago`;
const eventById = id => EVENTS.find(e => e.id === id);
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
