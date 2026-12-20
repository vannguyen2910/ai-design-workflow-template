// The one list the showcase page and check.js both read. Add a prototype with tools/new-prototype.js.
// A screen file is e2e-high-level-flow/<id>/screens/<file>; the flow is e2e-high-level-flow/<id>/flow.md.
const TEMPLATES = [
  { name: 'page', use: 'The shell around every screen: header with back, the screen, then an optional action bar and tab bar.' },
  { name: 'summary', use: 'Facts about the order and one next step.' },
  { name: 'form', use: 'The person enters or chooses something, then submits once.' },
  { name: 'browse', use: 'A list the person scans, searches and filters.' },
  { name: 'hero-home', use: 'One highlighted offer first, then sections and sideways shelves.', example: 'home.html' },
  { name: 'product-detail', use: 'A full-width picture, the choices, one add button.', example: 'product.html' },
  { name: 'cart-review', use: 'Items with steppers, a price breakdown, a large total, one button.', example: 'cart.html' },
  { name: 'confirmation', use: 'A code to present, the facts to remember, a map.', example: 'placed.html' },
  { name: 'intro', use: 'The first screen: one picture, a few reasons, one way in.', example: 'onboarding.html' },
  { name: 'settings-list', use: 'Who the person is, then grouped rows that open other screens.', example: 'account.html' },
];
const PROTOTYPES = [
  { id: 'urban-farm', title: 'Urban Farm', start: 'home.html',
    source: 'Flow 2 "Order and collect my box", in docs/user-flow.md, and the 17 screens of the original Urban farm checkout prototype',
    question: 'Can a buyer go from the For you screen to a placed order, and find that order again in the account, without asking anyone for help?',
    viewer: 'Course students, who learn the method and build their own prototype.',
    screens: [
      { file: 'onboarding.html', title: 'Welcome', template: 'summary', does: 'Reads why the app exists, taps Get started or skips' },
      { file: 'signup.html', title: 'Create account', template: 'form', does: 'Enters name, email and password' },
      { file: 'home.html', title: 'Home', template: 'summary', does: "Sees this week's bag, picks a size and starts a weekly bag, or looks around" },
      { file: 'explore.html', title: 'Explore', template: 'browse', does: 'Searches and filters the products, opens one' },
      { file: 'activities.html', title: 'Activities', template: 'summary', does: 'Reads farm stories and finds an event' },
      { file: 'product.html', title: 'Product', template: 'form', does: 'Chooses unit, quantity and the bag, adds it' },
      { file: 'details.html', title: "This week's bag", template: 'form', does: 'Chooses size, quantity, plan and extras, adds the bag to the cart' },
      { file: 'bag.html', title: 'Individual bags', template: 'browse', does: 'Sees the bags, starts a new one, continues to the cart' },
      { file: 'bag-detail.html', title: 'Bag', template: 'form', does: 'Renames the bag, changes quantities, removes the bag' },
      { file: 'cart.html', title: 'Your cart', template: 'summary', does: 'Sees items and subtotal, taps Check out' },
      { file: 'checkout.html', title: 'Check out', template: 'summary', does: 'Checks total, delivery and payment method' },
      { file: 'delivery.html', title: 'Delivery type', template: 'form', does: 'Chooses pick up or delivery, date and time' },
      { file: 'payment.html', title: 'Payment', template: 'form', does: 'Chooses how to pay and places the order' },
      { file: 'placed.html', title: 'Order placed', template: 'summary', does: 'Sees the order; a pick up code if picking up' },
      { file: 'account.html', title: 'Account', template: 'summary', does: 'Sees the account, opens orders or subscriptions, logs out' },
      { file: 'orders.html', title: 'Order history', template: 'browse', does: 'Sees the placed orders, opens one' },
      { file: 'order-detail.html', title: 'Order', template: 'summary', does: 'Reads items, totals, date and place' },
      { file: 'subscription.html', title: 'Subscription', template: 'summary', does: 'Pauses, resumes or cancels the weekly bag, or swaps its items' },
    ] },
  // scaffold:prototypes
];
// What to copy to start your own project. check.js fails when a path here does not exist.
const KIT = [
  { path: 'design-system/', what: 'Tokens, components, the Design System page and the checks' },
  { path: 'templates/', what: 'page, summary, form, browse and six layouts built on them' },
  { path: 'rules/', what: 'The build rules the AI follows' },
  { path: 'patterns/', what: 'How common problems behave' },
  { path: 'AGENTS.md', what: 'The index the AI reads first' },
  { path: 'tools/new-prototype.js', what: 'Makes the folder for a new prototype' },
  { path: 'showcase/', what: 'The two pages that show the kit and the prototypes' },
  { path: 'assets/', what: 'Images used by the screens; replace with yours' },
];
