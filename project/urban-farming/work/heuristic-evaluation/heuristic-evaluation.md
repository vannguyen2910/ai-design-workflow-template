---
type: "heuristic-evaluation"
title: "UX audit of the prototype"
stage: "Deliver"
status: "draft"
summary: "Screen-by-screen check of the Urban Farm buyer prototype (32 screens, three journeys) against Nielsen's 10 heuristics, with a 0 to 4 severity for each problem. The findings are an AI draft and still need the owner's check."
supports: []
embed: true
card_url: "#/heuristic-evaluation"
media:
  - "heuristic-whiteboard.html"
---

# UX audit of the prototype

Urban Farm buyer app · Berlin · phone view, 390 px wide · clickable prototype · English interface · walk-through of 2 Jan 2027.

## 1. What this is

A first expert check of the prototype before it goes to users. Every screen of the three buyer journeys is checked against Nielsen's 10 usability heuristics, and every problem is rated from 0 (not a problem) to 4 (catastrophe). Screen references such as J1 · 03 count the screens in the order a new buyer meets them.

**The whiteboard** on this page draws the same findings on the screens, one sticky note per finding and a pin on each spot. Use the Journey list to show one journey at a time. Open it in a normal browser for sharp screenshots.

**How it was made:** the prototype was walked through as a new buyer, from the welcome screen to a cancelled subscription, and every screenshot was looked at one by one. Because the prototype can be clicked, findings about what a tap does were tried out. No user took part. The repeated photos and the flat price of €20,00 per kilo are sample content and are not rated. The farmer side is not in the prototype, so it is not covered.

## 2. Summary

| Severity | Count | What it means here |
|---|---|---|
| 4 Catastrophe | 1 | One tap deletes a whole bag, with no question and no undo |
| 3 Major | 13 | A weekly charge and a total that are not shown when paying, orders for closed stalls or for food not sold there, no pick up code in the order, wrong facts in the cart, a hidden account, subscription controls that do not work |
| 2 Minor | 16 | Unclear labels, missing status, detours, information that does not match between screens |
| 1 Cosmetic | 3 | Small inconsistencies |

## 3. Findings

### Journey 1: Discover and choose

| Tag | Screen | Where on the screen | What the user sees | Principle | Sev | Why this level |
|---|---|---|---|---|---|---|
| UX-01 | J1 · 01, J1 · 03 | Bottom of Welcome; size block on Home | **Main button is below the first view.** On Welcome the picture fills the top half and “Get started” sits below the first view, under three cards and “Skip”. On Home “Start weekly bag” is hidden behind the tab bar. | Aesthetic and minimalist design | 2 | Users scroll and find it, but the first view of two entry screens shows no way forward |
| UX-02 | J1 · 02 Create account | Buttons under the form | **Sign up order hides the main action.** “Create account” is the last button, below “Continue with Google” and “Log in”. Both of those open Home straight away, with no sign in and no message. | Consistency and standards; Visibility of system status | 2 | A slowdown for a new user. Google and log in are known to be unfinished in the prototype |
| UX-03 | J1 · 03 Home | Address row at the top of Home | **Account is hidden behind the address.** The only way from Home to the account is the row “Grimmstr. 10, 10967 Berlin” with a map pin. It opens Account, not an address screen. No tab leads to Account, Orders or Subscription. | Match between system and the real world; Recognition rather than recall | 3 | Every user meets it, and finding the order again is part of the question this prototype asks |
| UX-04 | J1 · 07, J1 · 03 | Weekly bag card on Explore; red tag on Home | **“From €12,00” is not a real price.** Explore says the Late Summer Harvest Bag is “from €12,00”, but the smallest size costs €16,00. Home tags the same bag “10% OFF” without saying off what. | Match between system and the real world; Consistency and standards | 3 | Price is the main doubt buyers have about local food, and this price goes up one tap later |
| UX-05 | J1 · 06, J1 · 07 | Message on the chosen place; product cards on Explore | **Chosen pick up place is forgotten in Explore.** Hermannplatz Market is chosen, where only Grünzeug Hermann sells. Explore does not show the place and still offers Havelland Collective products. An order for them at Hermannplatz went through. | Visibility of system status; Error prevention | 3 | The buyer can pay for food that is not sold at the place they go to, and nothing warns them |
| UX-06 | J1 · 07 Explore | Round + button on product cards | **The + button does not add.** A dark round “+” sits next to the price, which usually means add now. It opens the product page instead. | Consistency and standards; Match between system and the real world | 2 | The wrong guess costs one extra screen each time |
| UX-07 | J1 · 07 Explore | Filter row; red tags | **Hidden filter and alarming tag.** The third filter, root vegetables, is off screen with nothing to hint at it. “IN SEASON” uses the same red tag as “10% OFF”. | Recognition rather than recall; Consistency and standards | 1 | Small, and the products can still be reached by scrolling |
| UX-08 | J1 · 08 Activities | Story pictures; farm cards; “See all farms”; Favourite tab | **Activities looks live but does nothing.** Three story pictures have no title and do not open. One farm is called “Farm”. “See all farms”, the event button “Join” and the Favourite tab give no response. | Visibility of system status; Match between system and the real world | 2 | It is not on the buying path, but a tap with no response makes the app look broken |
| UX-09 | J1 · 09, J1 · 01 | Facts card under the product name | **Harvest date is missing.** The product shows type, farm, price and “In season”, but no harvest date and no dish idea. Freshness is worded three ways: “Picked within a day of your pick up” (Welcome), “picked the day before you collect it” (product) and “packed within 48 hours of picking” (weekly bag). | Match between system and the real world; Consistency and standards | 2 | Doubt about quality keeps buyers away, and this is where the process map says trust is won. The order can still be placed |
| UX-10 | J1 · 11, J1 · 10 | “Add to bag” at the end of the page; green message higher up | **No visible feedback after Add to bag.** The button is at the very end, after other products. The message “Added to My bag.” appears more than half a screen above the visible part, so after the tap nothing seems to change. | Visibility of system status | 3 | It happens on every product. A second tap adds a second kilo that costs €20,00 |
| UX-11 | J1 · 09, J1 · 07 | Product header; Cart tab | **No path from a product to the bag.** After adding, the product page has no link to the bag or cart and no tab bar. The only way is back to Explore and then Cart. The Cart tab shows no count even with items inside. | Visibility of system status; User control and freedom | 2 | A detour for every product, but the cart can be reached |

### Journey 2: Build a bag and pay

| Tag | Screen | Where on the screen | What the user sees | Principle | Sev | Why this level |
|---|---|---|---|---|---|---|
| UX-12 | J2 · 02, J1 · 03 | Size buttons S, M, L | **Size changes between two screens.** Home preselects M (€24,00). “See what's inside” opens the same bag with S (€16,00) selected. Here the buttons show only letters; how many people each size feeds was on Home. | Error prevention; Recognition rather than recall | 2 | The buyer can order the wrong size without noticing, though the price is a clue |
| UX-13 | J2 · 03, J2 · 02 | “Package size” card | **Contents do not match the promise.** “Weight: 3 kg” and the same list are shown for every size. The listed parts add up to 1.9 kg. Kale, lettuce and apples, promised on Home, are not in the list. | Match between system and the real world; Consistency and standards | 2 | It weakens trust in the bag. Partly sample data, so check again with real contents |
| UX-14 | J2 · 07, J2 · 08 | Lines under each item | **Cart facts are wrong.** The cart shows “Size: M” for a size S bag, “Total weight: 1 kg” for a 3 kg bag and “Weight: 50g” for potatoes sold per kilo. Two portions of Rainbow Chard show €2,50 here and €5,00 in the bag. | Consistency and standards; Visibility of system status | 3 | Every buyer checks the cart before paying, and the facts contradict what they chose |
| UX-15 | J2 · 07, J2 · 05 | Minus button on quantity 1 | **One item cannot be removed.** The minus stops at 1 and there is no remove action, in the cart or in the bag. The only way to drop one vegetable is to remove the whole bag. A weekly bag cannot be taken out at all. | User control and freedom | 3 | Changing your mind is common, and staying within budget depends on it |
| UX-16 | J2 · 06 Bag detail, lower part | “Remove bag” just above “Done” | **Remove bag deletes at once.** “Remove bag” has the same solid green style as “Done” and sits right above it. One tap deleted the bag and its three items (€45,00), with no question and no undo. | Error prevention; User control and freedom | 4 | Work is lost for good after one slip, and the project's own scale names this case as level 4. Level confirmed by the owner, even though the bag can be rebuilt by hand |
| UX-17 | J2 · 10, J2 · 07 | Summary card at check out; “Weekly Subscription” box in the cart | **The weekly charge is not stated before paying.** After “Start weekly bag” the check out says only “Curated bag €24,00”. Neither this screen nor the payment screen says it repeats every week. In the cart the “Weekly Subscription” box is empty for a weekly bag, and tapping it does nothing. | Visibility of system status; Error prevention | 3 | The buyer agrees to a repeating charge without seeing it at the moment of payment |
| UX-18 | J2 · 13 Payment method | “Complete” button; payment choices | **Payment hides the total.** With card selected, the amount is not on the screen. The button that pays says “Complete”. With PayPal or bank the text says “You'll confirm in the next step”, but the order is placed at once. | Visibility of system status; Error prevention | 3 | It is the moment money moves, and the promised confirmation never comes |
| UX-19 | J2 · 12, J2 · 10 | Date and time fields; list of stalls | **A closed stall can be booked.** Date and time are typed by hand, and opening days are not shown. Tempelhof Field Stall sells on Saturday and Sunday, but an order for Monday 20 July at 09:00 was accepted. | Error prevention; Visibility of system status | 3 | The buyer travels to a stall that is not there |
| UX-20 | J2 · 08, J2 · 12 | Main button of each step | **Button names do not say what happens.** “Check out” in the cart opens a screen whose button is also “Check out”. “Complete” saves the delivery choice on one screen and pays on the next. | Consistency and standards; Match between system and the real world | 2 | Users get through by trial, but they cannot tell which tap is final |
| UX-21 | J2 · 11 Delivery type | “Delivery” option | **Delivery fee appears late.** The option “Delivery” shows no price. The €3,90 is added on the next screen in a line called “Fee”. | Visibility of system status | 2 | The amount is small and it shows before payment, but the choice is made without it |
| UX-22 | J2 · 11, J2 · 12, J3 · 03 | Titles and labels around pick up | **Pick up is called delivery.** Picking up at a stall is set under “Delivery type” and “Delivery date & time”. The account says “Next delivery” for a bag the buyer collects. | Match between system and the real world; Consistency and standards | 2 | The buyer may wait at home for a bag that waits at the market |
| UX-23 | J2 · 14 Payment errors | Card form | **Card fields use the wrong words.** The card number field is called “Account number” and the expiry date “Expired date”. The brand is “Mastercard” in one line and “Master Card” in the next. | Match between system and the real world; Consistency and standards | 2 | The error texts below are clear and help, so users recover |
| UX-24 | J2 · 04, J2 · 05 | “+ New bag” and “Continue to cart”; notes field | **Two equal main buttons.** Both buttons are solid green, and “Continue to cart” touches the screen edges while all others have a margin. In the bag the notes label is cut off: “Notes for this bag (e.g. ripeness, substi…”. | Aesthetic and minimalist design; Consistency and standards | 1 | Appearance only |

### Journey 3: Collect and manage

| Tag | Screen | Where on the screen | What the user sees | Principle | Sev | Why this level |
|---|---|---|---|---|---|---|
| UX-25 | J3 · 05, J3 · 01 | Order detail | **Pick up code is missing from the order.** The code is shown only on “Order placed”. “Return to my order” and the order history open a page with date, stall and items, but no code. | Recognition rather than recall; Visibility of system status | 3 | At the stall the buyer opens the order and cannot show the code. Affects every pick up order |
| UX-26 | J3 · 01, J3 · 02 | Back arrow on “Order placed”; title above the items | **Back leads to an empty cart.** The back arrow opens “Your cart is empty” right after paying. The bought items are listed under the title “Your Cart”. | User control and freedom; Match between system and the real world | 2 | It raises a short doubt about whether the order exists, but the order is safe |
| UX-27 | J3 · 04, J3 · 05 | Order card; order detail | **Orders have no status.** An order shows number, date and price, but not whether it is being packed, ready or collected. There is no way to change the time or cancel. | Visibility of system status; User control and freedom | 2 | The buyer must assume all is well until they stand at the stall |
| UX-28 | J3 · 03 Account | Account list | **Help and most account rows do nothing.** Seven of nine rows give no response, including “FAQs”, “Contact” and “Payments”. An “Account” row sits inside Account. No other screen offers help. | Help and documentation; Visibility of system status | 2 | Provisional: the rows are known to be unfinished. It becomes level 3 if the app ships like this, because there is no help when a pick up goes wrong |
| UX-29 | J3 · 06 Subscription | Five “Edit” links in “Your plan” | **Edit links do nothing.** Size, delivery, frequency, billing and payment method each have an “Edit” link. A tap gives no response. | Visibility of system status; User control and freedom | 3 | A subscriber cannot change the size, the stall or the card. The only working choices are pause and cancel |
| UX-30 | J3 · 06 Subscription | “Swap items” button | **Swap items opens the shop page.** “Swap items” opens the page that sells the weekly bag, with “Add to cart” at the end. Nothing can be swapped there. “Customize this week” on Home goes to the same page. | Match between system and the real world; User control and freedom | 3 | The subscriber cannot do what the button says and may buy a second bag by mistake |
| UX-31 | J3 · 06, J3 · 07 | “Cancel subscription”; message after it | **Cancelling takes one tap.** One tap ends the subscription with no question and no undo. The message “Subscription cancelled.” does not say what happens to the next bag or to what was paid. | Error prevention; Help users recognise, diagnose and recover from errors | 3 | A slip ends a paid plan. The buyer can start again from the same screen, so it is not level 4 |
| UX-32 | J3 · 06 Subscription | Date in the green card; delivery row | **Next bag date does not fit the stall.** The next bag is “Monday, 3 August, 2026” at Hermannplatz Market, which sells on Tuesday and Friday. The first pick up is 21 July, so one week has no bag and no explanation. | Visibility of system status; Match between system and the real world | 2 | Confusing for every subscriber. The date is sample data, so the rule behind it needs checking |
| UX-33 | J3 · 01, J3 · 04 | Date lines | **Dates in several formats.** The same moment is “21 July 2026, 16:00” at check out, while the order puts the time first, “16:00”, and then the date. Other dates read “Monday, 3 August, 2026” and “Sunday, Aug 2”. | Consistency and standards | 1 | Readable, only inconsistent |

## 4. Cross-check with your possible breakdowns

The user flow for this project does not mark breakdowns. The decision points of the user flow, the trust step of the process map and the prototype's own list of known gaps are used instead.

| Flow | Your breakdown | Result from the screens | See |
|---|---|---|---|
| User flow | 1 The product shows harvest date, origin and a dish idea | Partly: the farm is shown, the harvest date and the dish idea are not | UX-09 |
| | 2 The buyer sets quantity and how often | Partly: quantity works, but the weekly choice is not shown correctly in the cart | UX-17 |
| | 3 Within budget? If not, see cheaper seasonal options | Confirmed as a gap: no budget check and no cheaper option were found, and one item cannot be removed | UX-15 |
| | 4 Delivery or pick up, with a check for addresses outside the area | Partly: the choice works, no area check was found, and the fee comes late | UX-21, UX-22 |
| | 5 Choose a pop-up and a time slot | Confirmed as a gap: there are no slots, and a closed stall is accepted | UX-19 |
| | 6 Confirmation and a reminder | Partly: the confirmation is there, no reminder was found | UX-25, UX-27 |
| Process map | Check harvest date and origin, where trust is won | Partly: origin only | UX-09 |
| Known gaps | 1 Explore lists products the chosen place does not sell | Confirmed, rated 3 | UX-05 |
| | 2 A day when the place is closed is accepted | Confirmed, rated 3 | UX-19 |
| | 3 Cancel does not ask for confirmation | Confirmed, rated 3. Remove bag has the same problem, rated 4 | UX-31, UX-16 |
| | 4 Favourite, log in, Google and most account rows are not built | Confirmed: they look active but give no response or skip ahead | UX-02, UX-08, UX-28 |
| | 5 Items in the cart cannot be removed | Confirmed, rated 3. Quantity can be changed now | UX-15 |

**New problems that were not in your list:** UX-01, UX-03, UX-04, UX-06, UX-07, UX-10, UX-11, UX-12, UX-13, UX-14, UX-18, UX-20, UX-23, UX-24, UX-26, UX-29, UX-30, UX-32, UX-33.

## 5. Findings (verified)

*Empty. The checked version goes here after the owner reviews section 3: which findings to keep, change or drop, their own severity, and a second evaluator if there is one. Then ask the AI tool to create the finding items.*
