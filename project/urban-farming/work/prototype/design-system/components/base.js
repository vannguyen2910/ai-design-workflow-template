// Loaded first. Wrappers around the library (../library/vendor/ds-bundle.js): its components only draw,
// so a native link, button or input sits on each one for keyboard and screen reader.
const h = React.createElement;
const DS = window.UrbanFarmingDesignSystem_a4ec1f;
const full = { width: '100%' };
const Card = (...c) => h('div', { className: 'card' }, ...c);
const Head = (title, sub) => h(DS.Heading, { text1: title, text2: sub, subheading: !!sub, showTrailing: false });
const KV = (a, b) => h(DS.Keyvalue, { key: a, text1: a, text3: b, showSublabel: false, showImage: false });
const Line = () => h(DS.Divider, { vertical: false, style: full });
