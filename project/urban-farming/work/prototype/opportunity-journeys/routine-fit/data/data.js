// The data every screen of this journey reads (rules/data-and-content.md). Places, farms and detours are invented.
const NS = 'routine-fit', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when places are real
const NEW = () => ({ items: [], stops: [], time: '', place: '', day: '' });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), stops: ['Supermarket', 'Train station'], time: 'After work', place: 'supermarket', day: 'Tuesday' };
const asked = new URLSearchParams(location.search), demo = asked.has('demo'), start = asked.has('start');
const order = demo ? DEMO : start ? NEW() : load('order') || NEW();
const save = () => put('order', order);
if (demo || start) save();
// Sends the person to the start when the answer this screen needs is missing.
const needs = (key, file) => { if (!order[key]) location.replace(file); };

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const STOPS = ['Supermarket', 'Train station', 'Office', 'Home'];
// days: 0 = Sunday; detour in minutes; pin = [left %, top %] on the map.
const PLACES = [
  { id: 'supermarket', name: 'Supermarket forecourt stand', stop: 'Supermarket', days: [2, 5], from: '16:00', to: '20:00', detour: 0, farms: ['Grünzeug Hermann', 'Havelland Collective'], pin: [30, 36] },
  { id: 'station-morning', name: 'Station pop-up', stop: 'Train station', days: [1, 3], from: '07:00', to: '09:30', detour: 0, farms: ['Havelland Collective'], pin: [53, 58] },
  { id: 'station-evening', name: 'Station evening stand', stop: 'Train station', days: [4], from: '16:30', to: '19:30', detour: 4, farms: ['Grünzeug Hermann'], pin: [56, 20] },
  { id: 'office', name: 'Office courtyard', stop: 'Office', days: [3], from: '12:00', to: '18:30', detour: 0, farms: ['Havelland Collective'], pin: [82, 40] },
  { id: 'neighbourhood', name: 'Neighbourhood market', stop: 'Home', days: [6], from: '09:00', to: '14:00', detour: 6, farms: ['Grünzeug Hermann', 'Havelland Collective'], pin: [20, 76] },
];
const TIMES = {
  'Before work': ['Open before 09:00', p => p.from < '09:00'],
  'After work': ['Open until 18:00 or later', p => p.to >= '18:00'],
  'Weekend': ['Saturday or Sunday', p => p.days.includes(6) || p.days.includes(0)],
};
const matches = (p, { stops, time }) => stops.includes(p.stop) && !!TIMES[time] && TIMES[time][1](p);
const placeById = id => PLACES.find(p => p.id === id);
const detourText = p => p.detour ? `+${p.detour} min` : 'No detour';
const hours = p => `${p.days.map(d => DAYS[d]).join(' and ')}, ${p.from} to ${p.to}`;
// The next date for each day this place is open, soonest first: [{ day: 'Tuesday', date: '21 July 2026' }, ...].
const openings = p => [0, 1, 2, 3, 4, 5, 6].map(n => { const d = new Date(TODAY + 'T00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d; })
  .filter(d => p.days.includes(d.getUTCDay()))
  .map(d => ({ day: DAYS[d.getUTCDay()], date: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) }));
const photo = p => ROOT + `assets/images/img${PLACES.indexOf(placeById(p.id)) % 2 + 1}.jpeg`; // shortcut: two stock photos, use real ones when places are real
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
