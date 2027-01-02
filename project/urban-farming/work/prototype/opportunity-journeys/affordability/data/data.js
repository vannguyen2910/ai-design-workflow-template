// The data every screen of this journey reads (rules/data-and-content.md). Everything below is invented sample data.
const NS = 'affordability', TODAY = '2026-07-18'; // shortcut: fixed demo date, use the real date when the data is real
const NEW = () => ({ items: [], budget: 0, typed: '', list: {}, ready: false, trial: false });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
// ?demo (from the process map or the step list) starts a screen from these sample choices; ?start clears them.
const DEMO = { ...NEW(), budget: 20, typed: '20', list: { potatoes: 2, carrots: 1, lettuce: 1, courgettes: 1 }, ready: true };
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

// In season in July: [id, name, pack, price].
const SEASON = [['potatoes', 'Potatoes', '1 kg', 2.5], ['carrots', 'Carrots', '1 kg', 2], ['courgettes', 'Courgettes', '500 g', 2.2], ['lettuce', 'Lettuce', '1 piece', 1.8], ['beans', 'Green beans', '500 g', 3.5], ['tomatoes', 'Tomatoes', '500 g', 3.8]];
const photo = n => ROOT + `assets/images/img${n % 2 + 1}.jpeg`; // shortcut: two stock photos, use real ones later
const TRIAL = 9; // a small box, paid once
const listTotal = list => cents(SEASON.reduce((s, [id, , , price]) => s + (list[id] || 0) * price, 0));
const weekTotal = o => o.trial ? TRIAL : listTotal(o.list);
const leftText = (budget, total) => `${euro(cents(budget - total))} left of ${euro(budget)}`;
const chosen = o => SEASON.filter(([id]) => o.list[id]);
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
