// The data every screen of this journey reads (rules/data-and-content.md). Everything below is invented sample data.
const NS = 'distribution', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when the data is real
const NEW = () => ({ items: [], way: '' });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), way: 'route' };
const asked = new URLSearchParams(location.search), demo = asked.has('demo'), start = asked.has('start');
const order = demo ? DEMO : start ? NEW() : load('order') || NEW();
const save = () => put('order', order);
if (demo || start) save();
// Sends the person back when the answer this screen needs is missing; false when it did.
const needs = (key, file) => { if (order[key]) return true; location.replace(file); return false; };
const euro = n => (n < 0 ? '-' : '') + '€' + Math.abs(n).toFixed(2).replace('.', ',');
const cents = n => Math.round(n * 100) / 100;
const DAY = 'Tuesday, 21 July 2026';
const PLACES = [{ name: 'Supermarket forecourt stand', orders: 6, worth: 90, pin: [30, 36, 1] }, { name: 'Station pop-up', orders: 5, worth: 75, pin: [53, 58, 2] }, { name: 'Office courtyard', orders: 3, worth: 45, pin: [82, 40, 3] }];
const sum = k => PLACES.reduce((s, p) => s + p[k], 0);
const WAYS = [
  { id: 'route', name: 'Shared route', about: 'A driver collects from you', min: 20, cost: 18, stops: 1, where: 'At your farm', time: '07:30' },
  { id: 'hub', name: 'Drop at one hub', about: 'You bring all to one place', min: 45, cost: 8, stops: 1, where: 'At the shared hub', time: '08:00' },
  { id: 'drive', name: 'Drive to all places', about: 'You make every stop', min: 150, cost: 24, stops: 3, where: 'At 3 pick up places', time: 'From 07:00' },
];
const wayById = id => WAYS.find(x => x.id === id);
const keep = x => cents(sum('worth') - x.cost);
const stopsText = x => (x.stops === 1 ? 'One stop' : 'Three stops') + ' on Tuesday';
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
