// What every journey's Home shares, so each one starts and ends inside the same app. Loaded by home.html after page.js.
// end = the visit after the task is done. Only the Home tab works: a journey is not left by accident.
const buyerHome = end => ({ home: { address: 'Grimmstr. 10, 10967 Berlin', href: '#' }, tab: 1, hrefs: ['home.html', '#', '#', '#', '#'], step: end ? 'end' : '' });
// The farmer's tabs are a proposal: the app has no farmer side yet.
const farmerHome = end => ({ home: { address: 'Hermannplatz 1, 10967 Berlin', href: '#' }, tab: 1, tabs: [['Home', 'home'], ['Harvest', 'calendar'], ['Orders', 'bill'], ['My farm', 'store']], hrefs: ['home.html', '#', '#', '#'], step: end ? 'end' : '' });
const shelf = (title, text, tiles) => ({ title, text, scroll: true, content: tiles.map(([name, rows], n) => h(InfoTile, { key: name, image: ROOT + `assets/images/img${n % 2 + 1}.jpeg`, title: name, rows })) });
const FARM_SHELF = () => shelf('Farms in the area', '', [['Grünzeug Hermann', [['clock', 'Monday to Saturday, 09:00 to 20:00'], ['pin', 'Hermannplatz 1, 10967 Berlin']]], ['Havelland Collective', [['clock', 'Monday to Friday, 08:00 to 18:00'], ['pin', 'Grimmstr. 10, 10967 Berlin']]]]);
const SEASON_SHELF = () => shelf('Seasonal harvest', 'Ready to harvest in July', [['Potatoes', [['calendar', 'June to October']]], ['Courgettes', [['calendar', 'June to September']]], ['Green beans', [['calendar', 'July to September']]]]);
const PLACES_MAP = () => ({ title: 'Where buyers collect', text: 'Pick up places near your farm', content: h(MapImg, { pins: [[30, 36], [53, 58], [82, 40]] }) });
// The sections under the offer, in the order of the full flow's Home.
const BUYER_SECTIONS = (pins = [[30, 36], [53, 58], [82, 76]]) => [{ title: 'Fresh groceries around the corner', text: 'See where you can find our pop-up stalls', content: h(MapImg, { pins }) }, FARM_SHELF(), SEASON_SHELF()];
const FARMER_SECTIONS = () => [PLACES_MAP(), SEASON_SHELF()];
