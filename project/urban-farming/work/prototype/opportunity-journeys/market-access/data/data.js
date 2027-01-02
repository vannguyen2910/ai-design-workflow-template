// The data every screen of this journey reads (rules/data-and-content.md). Everything below is invented sample data.
const NS = 'market-access', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when the data is real
const NEW = () => ({ items: [], channel: '', product: '', kg: '', price: '', sent: false });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), channel: 'app', product: 'Potatoes', kg: '10', price: '3,00', sent: true };
const asked = new URLSearchParams(location.search), demo = asked.has('demo'), start = asked.has('start');
const order = demo ? DEMO : start ? NEW() : load('order') || NEW();
const save = () => put('order', order);
if (demo || start) save();
// Sends the person back when the answer this screen needs is missing; false when it did.
const needs = (key, file) => { if (order[key]) return true; location.replace(file); return false; };
const euro = n => (n < 0 ? '-' : '') + '€' + Math.abs(n).toFixed(2).replace('.', ',');
const cents = n => Math.round(n * 100) / 100;
// '12', '12,50' or '12.50' as a number; null for anything else and for 0.
const parseNumber = t => /^\d+([.,]\d{1,2})?$/.test(t.trim()) && Number(t.trim().replace(',', '.')) || null;

// fee: a share of the sales, or a fixed amount for the day.
const CHANNELS = [
  { id: 'app', group: 'Online', name: 'App listing', time: '10 min a week', share: 0.08, fee: '8% of sales' },
  { id: 'popup', group: 'In person', name: 'Station pop-up', time: '2 h', day: 15, fee: '€15,00 a day' },
  { id: 'store', group: 'In person', name: 'Organic store shelf', time: '1 h', share: 0.25, fee: '25% of sales' },
];
const channelById = id => CHANNELS.find(c => c.id === id);
const keeps = (c, kg, price) => cents(kg * price * (1 - (c.share || 0)) - (c.day || 0));
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
