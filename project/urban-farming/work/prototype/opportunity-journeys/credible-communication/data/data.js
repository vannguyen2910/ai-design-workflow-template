// The data every screen of this journey reads (rules/data-and-content.md). Everything below is invented sample data.
const NS = 'credible-communication', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when the data is real
const NEW = () => ({ items: [], farm: '', story: '', how: '', product: '', picked: '', live: false });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), farm: 'Grünzeug Hermann', story: 'A small garden between two houses, run by neighbours.', how: 'In soil, outdoors, watered by hand.', product: 'Courgettes', picked: '17/07/2026', live: true };
const asked = new URLSearchParams(location.search), demo = asked.has('demo'), start = asked.has('start');
const order = demo ? DEMO : start ? NEW() : load('order') || NEW();
const save = () => put('order', order);
if (demo || start) save();
// Sends the person back when the answer this screen needs is missing; false when it did.
const needs = (key, file) => { if (order[key]) return true; location.replace(file); return false; };
const euro = n => (n < 0 ? '-' : '') + '€' + Math.abs(n).toFixed(2).replace('.', ',');
const cents = n => Math.round(n * 100) / 100;
const dateText = iso => new Date(iso + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// 'DD/MM/YYYY' as an ISO date; '' when that day does not exist.
const toISO = t => { const m = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(t.trim()); if (!m) return ''; const iso = `${m[3]}-${m[2]}-${m[1]}`, d = new Date(iso); return !isNaN(d) && d.toISOString().startsWith(iso) ? iso : ''; };
// Keeps the typed text on every key press, so Back never loses it; an edited profile has to be published again.
const keep = (k, v) => { Object.assign(order, { [k]: v, live: false }); save(); };
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
