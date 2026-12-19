// The data every screen of this prototype reads (rules/data-and-content.md). Sample farms, not real ones.
// The state object is called `order` because templates/page.js reads order.items for the cart badge.
const NS = 'find-food';
const FARMS = [
  { id: 'kreuzberg-rooftop', name: 'Kreuzberg Rooftop Farm', area: 'Kreuzberg', km: 1.2, vegan: true, price: 2, days: 'Tue, Fri', img: 'img1',
    story: 'Salad leaves and herbs grown on a roof above a school. Everything is picked the morning you collect it.',
    harvest: ['Tue: salad leaves, herbs', 'Fri: tomatoes, chard'], pickups: [['Kreuzberg Market', 'Grimmstr. 10, 10967 Berlin', 'Tue 08:00 to 12:00']] },
  { id: 'tempelhof-roots', name: 'Tempelhof Roots', area: 'Tempelhof', km: 3.4, vegan: true, price: 1, days: 'Wed, Sat', img: 'img2',
    story: 'A community field on the edge of the old airport. Root vegetables and cabbage at low prices.',
    harvest: ['Wed: potatoes, carrots', 'Sat: cabbage, beetroot'], pickups: [['Tempelhof Field Stall', 'Oderstr. 4, 12049 Berlin', 'Sat 09:00 to 13:00']] },
  { id: 'pankow-meadow', name: 'Pankow Meadow Garden', area: 'Pankow', km: 6.8, vegan: false, price: 2, days: 'Thu, Sat', img: 'img1',
    story: 'A small family garden with free-range hens and bees. Eggs, honey and seasonal vegetables.',
    harvest: ['Thu: eggs, honey', 'Sat: courgettes, beans'], pickups: [['Pankow Market', 'Breite Str. 20, 13187 Berlin', 'Thu 14:00 to 18:00']] },
  { id: 'neukoelln-greens', name: 'Neukölln Greens', area: 'Neukölln', km: 2.5, vegan: true, price: 3, days: 'Mon, Fri', img: 'img2',
    story: 'An indoor farm that grows microgreens and mushrooms all year, even in January.',
    harvest: ['Mon: microgreens', 'Fri: mushrooms'], pickups: [['Hermannplatz Market', 'Hermannplatz 1, 10967 Berlin', 'Fri 10:00 to 14:00']] },
  { id: 'spandau-orchard', name: 'Spandau Orchard', area: 'Spandau', km: 11, vegan: false, price: 1, days: 'Sun', img: 'img1',
    story: 'Old apple and pear trees, plus milk and yoghurt from a neighbour. A longer ride, a lower price.',
    harvest: ['Sun: apples, pears, yoghurt'], pickups: [['Spandau Old Town Stall', 'Markt 3, 13597 Berlin', 'Sun 10:00 to 14:00']] },
];
const NEW = () => ({ items: [], profile: { diet: 'any', budget: 'any', postcode: '' }, saved: [] });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
const reset = () => Object.keys(sessionStorage).filter(k => k.startsWith(NS + ':')).forEach(k => sessionStorage.removeItem(k));
const order = { ...NEW(), ...load('order') };
const save = () => put('order', order);
const euro = n => '€' + n.toFixed(2).replace('.', ',');
// A postcode starting with 1 is Berlin, where the sample farms are. No postcode (profile skipped) shows every farm.
const nearby = o => !o.profile.postcode || o.profile.postcode.startsWith('1') ? FARMS : [];
const NEAR_KM = 3;
// Filters start from the profile; the person can change them on the farms screen.
const startFilters = o => ({ vegan: o.profile.diet === 'vegan', budget: o.profile.budget === 'low', near: false });
const matches = (f, filt, q) => (!filt.vegan || f.vegan) && (!filt.budget || f.price <= 2) && (!filt.near || f.km <= NEAR_KM)
  && f.name.toLowerCase().includes(q.trim().toLowerCase());
const HREFS = ['welcome.html', 'farms.html', '#', 'favourites.html', '#']; // the bottom bar: Explore and Favourite work, the rest are not built
const farmById = id => FARMS.find(f => f.id === id);
const PRICE_TEXT = { 1: 'Budget', 2: 'Mid price', 3: 'Premium' };
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
