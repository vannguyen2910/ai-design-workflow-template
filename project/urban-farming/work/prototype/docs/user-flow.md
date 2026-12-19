---
type: "document"
title: "User flows"
stage: "Develop"
status: "draft"
summary: ""
supports: []
---

# User's Flow — Urban Farming

**Product:** Discovery app + in-store shopping (digital meets physical)
**Personas:** Lily (Consumer, 24) · Markus (Consumer, 41) · Ingrid (Consumer, 57) · Farmer A / Farmer B (Urban Farmer)
**Research basis:** User Journey Map · Persona Board · Opportunity Solution Map · Research Synthesis

---

## How to Read This Document

Each flow is named after the user's goal — what they are trying to accomplish. Flows are broken into sequential steps with decision points, touchpoints, and the key insight from research that motivates each design decision.

> **Two entry scenarios run across consumer flows:**
> - **Scenario A — Digital first:** User finds the app online → browses → orders → picks up in person
> - **Scenario B — Physical first:** User encounters a pop-up truck → buys on the spot → downloads the app → continues digitally

---

---

# 🛒 Consumer Flows

---

## Flow 1 — "Find fresh food near me"

> **User goal:** Discover local farms and pickup points that fit my location, budget, and diet — without having to search everywhere.

**Persona:** Lily, 24 / Markus, 41 / Ingrid, 57
**Entry point:** App store download (Scenario A) · Pop-up truck encounter (Scenario B)
**End point:** Consumer sees a personalised map of nearby farms and pickup points

**Research insight:** 71% of consumers don't know where to buy local food — this is a visibility and discovery problem, not a motivation problem. *(Research Synthesis, Finding 3)*

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Downloads the app (Scenario A) or scans QR code at pop-up truck (Scenario B) | App Store / QR code prompt | — |
| 2 | Opens the app for the first time → sees welcome screen | App onboarding screen | — |
| 3 | Sets up profile: dietary preferences, budget range, location / commute route | Onboarding form (diet, budget, location) | If user skips → default map loads unfiltered |
| 4 | App generates a personalised map based on profile inputs | Map view (filtered by preferences) | If no farms nearby → "More farms coming soon" + notify me option |
| 5 | Browses farm listings on the map — filtered by proximity, price, and diet | Farm listing cards (name, distance, pickup days) | — |
| 6 | Taps a farm card → views farm profile (photos, story, harvest schedule, pickup points) | Farm profile page | If pickup point doesn't fit routine → continues browsing |
| 7 | Saves farm to favourites or proceeds to browse products | Favourites / Product listing | — |

**💡 Opportunity:** Profile-first onboarding (diet, budget, location) personalises the map from step one — addressing the discovery gap without requiring the consumer to search manually. *(Opportunity Solution Map, Opportunity 1 — Routine Fit)*

---

## Flow 2 — "Order and collect my box"

> **User goal:** Choose the products I want, place an order that fits my budget, and pick it up at a location that's already on my route.

**Persona:** Lily, 24 / Markus, 41
**Entry point:** Farm profile page or product listing (from Flow 1)
**End point:** Consumer collects their order at the pickup point and completes the transaction

**Research insight:** Consumers prefer to shop in person — digital ordering alone won't win them over; freshness only becomes real when they can see and touch it. 100% of survey respondents prefer in-store shopping. *(Research Synthesis, Finding 4)*

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Browses product listings filtered by season, price, and diet preferences | Product listing page (filters: price, quality, season) | — |
| 2 | Views a product page → reads harvest date, origin story, CO2 indicator, and seasonal dish proposal | Product page (freshness indicator, "how it's grown", dish idea) | If price feels high → checks seasonal dish idea to see if it fits budget |
| 3 | Chooses order type: build-your-own box or pre-curated weekly box | Order type selector | — |
| 4 | Adds products to box, adjusts quantities, selects delivery frequency (one-time or subscription) | Build-your-own box builder (mobile webshop) | If total exceeds budget → app suggests lower-cost seasonal alternatives |
| 5 | Chooses fulfillment method: **delivery to address** or **pop-up shop pickup** | Fulfillment selector (delivery / pop-up pickup) | — |
| 5a | *(If delivery)* Enters delivery address and selects preferred delivery day | Delivery address form + date selector | If address is outside delivery zone → suggested nearest pop-up location shown as alternative |
| 5b | *(If pop-up pickup)* Selects a platform-operated pop-up location and collection time slot from the map | Pickup location map + time slot selector | If preferred location is fully booked → shows next available slot or alternative point |
| 6 | Reviews order summary and confirms | Order confirmation screen | — |
| 7 | Receives confirmation and pickup reminder notification | Push notification / email confirmation | — |
| 8 | Travels to pickup point (market stall, on-farm shop, or pop-up truck) | Physical pickup point — market, on-farm shop, supermarket forecourt, transit hub | — |
| 9 | Collects order — brief exchange with farmer or vendor | Face-to-face pickup moment ("Farmer E moment") | — |
| 10 | Order marked as collected in app | App order history | — |

**💡 Opportunity:** The in-person pickup is the most trust-building moment in the journey — the digital promise is verified by physical reality. The pop-up truck extends this to the consumer's existing routine. *(User Journey Map, Stage 4 — Purchase)*

---

## Flow 3 — "Earn and redeem my rewards"

> **User goal:** Feel rewarded for buying local food and have a reason to come back, without it feeling like extra effort.

**Persona:** Lily, 24
**Entry point:** Post-purchase screen (after completing Flow 2)
**End point:** Consumer redeems points for a discount on their next order

**Research insight:** A good first purchase isn't enough — the supermarket habit is deeply ingrained, and without a strong convenience hook, consumers will drift back to what's familiar. *(User Journey Map, Stage 5 — Retention)*

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Completes a purchase → sees "You earned X points" confirmation on post-purchase screen | Post-purchase screen (points earned summary) | — |
| 2 | Opens the app the following week → sees points balance and progress toward next reward | App home / rewards dashboard | If points balance is low → app shows "You're X points away from a discount" |
| 3 | Browses "This week's seasonal special" — dish idea paired with current harvest | Seasonal dish guide (weekly push notification or home screen card) | If interested → taps through to product listing |
| 4 | Adds seasonal products to a new order | Product listing → box builder | — |
| 5 | At checkout, sees available rewards → applies points discount | Checkout screen (points redemption toggle) | If not enough points → option to buy now and earn toward next reward |
| 6 | Completes purchase with discount applied → earns new points | Order confirmation + updated points balance | — |
| 7 | App prompts to share: "Tell a friend and earn bonus points" | Social share prompt | Optional — consumer can skip |

**💡 Opportunity:** The collectible points system adds a rational reason to return — making it cheaper to stay loyal than to drift back to the supermarket. Seasonal dish hooks make the next order feel easy and concrete, not aspirational. *(Opportunity Solution Map, Opportunity 2 — Affordability · Opportunity 3 — Perceived Value)*

---

## Flow 4 — "Set up my recurring subscription"

> **User goal:** Lock in regular deliveries or pickups of local food so I don't have to re-order every week — and keep the flexibility to adjust as my needs change.

**Persona:** Lily, 24 / Markus, 41
**Entry point:** Post-purchase prompt (after a completed order in Flow 2) or app home screen
**End point:** Subscription is active; consumer receives confirmation and knows when their first recurring order will be fulfilled

**Research insight:** A good first purchase isn't enough — the supermarket habit is deeply ingrained, and without a strong convenience hook, consumers will drift back to what's familiar. Subscription removes the need to actively decide each week. *(Opportunity Solution Map, Opportunity 1 — Routine Fit)*

---

### Pre-condition

Consumer has completed at least one order (Flow 2) and expressed satisfaction — either by rating the experience, returning to the app within the same week, or tapping a "Subscribe & save" prompt.

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Sees subscription prompt after completing an order: "Loved it? Get this every week." | Post-purchase screen / app home banner | If consumer dismisses → prompt reappears after next purchase; not shown repeatedly to avoid fatigue |
| 2 | Taps prompt → lands on subscription setup screen | Subscription setup screen | — |
| 3 | Chooses box type: **auto-curated weekly box** (platform selects seasonal produce) or **build-your-own recurring box** (consumer picks products and quantities) | Box type selector | — |
| 4 | Sets frequency: weekly / bi-weekly / monthly | Frequency selector | — |
| 5 | Chooses fulfillment method for the subscription: **delivery** or **pop-up pickup** | Fulfillment selector (delivery / pop-up pickup) | — |
| 5a | *(If delivery)* Confirms delivery address and preferred delivery day | Delivery address + day selector | If address is outside delivery zone → pop-up pickup shown as alternative |
| 5b | *(If pop-up pickup)* Selects preferred platform-operated location and recurring time slot | Pickup location map + recurring time slot selector | If preferred slot is unavailable → next available slot suggested |
| 6 | Reviews subscription summary: box type, frequency, fulfillment method, estimated cost per cycle | Subscription summary screen | If cost is too high → option to switch to a smaller box or lower frequency |
| 7 | Confirms and activates subscription | Confirm subscription button | — |
| 8 | Receives confirmation: subscription active, first order date, and how to manage or pause it | Confirmation screen + email summary | — |
| 9 | First recurring order is automatically generated and sent to the farmer's order dashboard | Platform automated order trigger → Farmer Flow 3 | If auto-curated box → platform selects seasonal produce based on consumer profile; consumer notified of contents before fulfillment |

---

### Managing the subscription (ongoing)

| Action | Touchpoint |
|--------|------------|
| Pause subscription (holiday, busy week) | Subscription settings → pause toggle |
| Skip a single delivery | Order detail → "Skip this week" |
| Swap products in the next box | Box editor (editable up to X days before fulfillment) |
| Cancel subscription | Subscription settings → cancel flow (with save offer before confirming) |

---

**💡 Opportunity:** Subscription is the strongest retention mechanic — it removes the weekly decision and creates predictable revenue for the farmer. Auto-curated boxes tied to the seasonal harvest listing (Farmer Flow 2) means the farmer's weekly update directly powers the consumer's next box, creating a live connection between supply and demand. *(User Journey Map, Stage 5 — Retention; Opportunity Solution Map, Opportunity 1 — Routine Fit)*

---

---

# 🌱 Farmer Flows

---

## Flow 1 — "Get my farm discovered"

> **User goal:** Create a profile that shows who I am, what I grow, and how to find me — so the right consumers can discover and trust my farm before they ever buy.

**Persona:** Farmer A, 35 / Farmer B, 43
**Entry point:** Platform invitation or self-registration
**End point:** Farm profile is live and visible on the consumer-facing map

**Research insight:** Farmers put effort into sustainable growing but consumers don't see it — without that visibility, local produce loses to cheaper supermarket alternatives on price alone. *(User Journey Map, Stage 1 — Awareness)*

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Registers on the platform (email or invitation link) | Registration screen | — |
| 2 | Completes farm onboarding: farm name, location, growing method, short story | Onboarding form (guided, step-by-step) | If farmer skips steps → profile saved as draft, prompted to complete before going live |
| 3 | Uploads farm photos and a short video or portrait | Media upload tool | If no media uploaded → placeholder with prompt to add later |
| 4 | Writes or generates "How it's grown" content — growing practices, values, certifications | "How it's grown" content editor | — |
| 5 | Browses the platform's registry of existing pickup locations (market stalls operated by the platform) → requests to register at one or more locations | Platform pickup location registry (list view: location name, address, days/hours, available slots) | If preferred location has no available slot → joins waitlist or selects alternative |
| 6 | Platform confirms the registration → farm is linked to the selected pickup point(s) | Registration confirmation (platform-side approval) | If registration is pending approval → profile saved as draft until confirmed |
| 7 | Previews the farm profile as a consumer would see it — including confirmed pickup locations | Consumer-view preview | If farmer wants to edit → returns to form |
| 7 | Publishes profile → farm appears on the consumer map | Live farm profile on map | — |

**💡 Opportunity:** Simple, guided onboarding reduces admin friction — farmers are already stretched by bureaucracy and won't adopt a platform that adds more complexity. The platform managing pickup locations (rather than leaving it to each farmer) is key: it removes the logistics setup burden and gives consumers a consistent, trustworthy set of collection points. *(Research Synthesis, Interview — Farmer E / Farmer D; Opportunity Solution Map, Opportunity 3 — Distribution)*

> **Platform model note:** Pickup locations (market stalls and other collection points) are operated and maintained by the platform. Farmers do not create locations — they register to join existing ones. This keeps the consumer-facing map consistent and reduces per-farmer operational overhead.

---

## Flow 2 — "List my weekly harvest"

> **User goal:** Quickly update what I'm selling this week — including prices, seasonal tags, and quality information — so consumers can find and filter my products accurately.

**Persona:** Farmer A, 35 / Farmer B, 43
**Entry point:** Farmer dashboard (weekly task)
**End point:** Products are published with correct tags and available in the consumer-facing product listing

**Research insight:** Farmers have the capacity to sell more — the problem is that consumers can't tell the difference between real organic quality and the cheaper "good enough" version already on supermarket shelves. *(User Journey Map, Stage 3 — Consideration)*

---

### Steps

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Logs into the farmer dashboard | Farmer dashboard | — |
| 2 | Opens weekly listing tool → sees previous week's products as a starting template | Weekly listing tool (template-based) | — |
| 3 | Adjusts quantities and availability for each product | Stock quantity editor | If a product is out of season → marks as unavailable or removes from listing |
| 4 | Tags each product: quality tier (standard / premium / organic), price category (budget / mid / premium), seasonal flag | Product tagging interface (quick-select labels) | — |
| 5 | Adds harvest date to each product (same-day or day before) | Harvest date picker | — |
| 6 | Optionally adds a "How it's grown" note or seasonal context for new products | Product description editor | — |
| 7 | Reviews full listing and publishes | Listing preview → publish button | If any product is missing a required tag → prompted before publishing |
| 8 | Products appear live in the consumer-facing listing with filters working correctly | Consumer product listing | — |

**💡 Opportunity:** Template-based weekly listing (pre-filled from last week) drastically reduces the time farmers spend on admin — the biggest friction point cited across all farmer interviews. *(Research Synthesis, Interview — Farmer D; Opportunity Solution Map, Opportunity 1 — Credible Communication)*

---

## Flow 3 — "Prepare and fulfill my orders"

> **User goal:** See what customers have ordered, prepare their boxes efficiently, and get them to the right place — whether that's a delivery handoff or a pop-up shop — without adding complexity to how I already run my farm.

**Persona:** Farmer A, 35 / Farmer B, 43
**Entry point:** Order notification (push or email) or farmer dashboard
**End point:** Orders are fulfilled via the consumer's chosen method (delivery or pop-up pickup); consumer is notified

**Research insight:** The most loyal customers come from direct, personal contact — but at scale, farmers can't rely on individual conversations alone to build that trust. *(User Journey Map, Stage 4 — Purchase)*

---

### Steps — Shared (all orders)

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| 1 | Receives order notification (new order placed by consumer) | Push notification / email alert | — |
| 2 | Opens order dashboard → sees list of all orders, grouped by fulfillment type (delivery / pop-up pickup) and date | Order dashboard (grouped view: delivery orders · pop-up pickup orders) | — |
| 3 | Reviews individual order details — product list, quantities, custom box variations, fulfillment method | Order detail view | If a product is unexpectedly out of stock → marks substitution needed, consumer is notified |
| 4 | Prepares orders — picks and packs produce according to each order | Physical preparation (no app step) | **→ Delivery path** or **→ Pop-up pickup path** (see below) |

---

### → Delivery path

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| D1 | Consolidates delivery orders → hands off packed boxes to the platform's shared delivery logistics | Delivery handoff point (shared cold storage or aggregated pickup route) | If logistics window is missed → farmer notified to reschedule handoff |
| D2 | Marks orders as "Dispatched" in the dashboard | Order status update (dispatched toggle) | — |
| D3 | Consumer receives "Your order is on its way" notification | Push notification to consumer | — |
| D4 | Delivery completed → order automatically marked as "Delivered" via platform logistics confirmation | Order history / revenue dashboard | If delivery fails → platform flags for re-attempt or consumer follow-up |

---

### → Pop-up pickup path

| Step | Action | Touchpoint | Decision Point |
|------|--------|------------|----------------|
| P1 | Transports packed boxes to the assigned platform-operated pop-up location for the scheduled day | Physical transport to pop-up shop location | If farmer cannot staff the location → coordinates with platform operator for coverage |
| P2 | Sets up at the pop-up shop — arranges products, checks order list for the day | Pop-up shop setup (on-site) | — |
| P3 | Marks orders as "Ready for pickup" at that location in the dashboard | Order status update (ready toggle, linked to location) | — |
| P4 | Consumer receives "Your order is ready at [location]" notification | Push notification to consumer | — |
| P5 | Consumer arrives and collects — brief exchange with farmer or vendor | Face-to-face collection moment ("Farmer E moment") | If consumer doesn't collect within pickup window → order flagged for follow-up |
| P6 | Order marked as "Collected" in the dashboard | Order history / revenue dashboard | — |

---

**💡 Opportunity:** Grouping orders by fulfillment type in the dashboard means farmers can batch-prep delivery boxes separately from pop-up stock — reducing errors and packing time. Shared logistics infrastructure (cold storage, aggregated routes) makes delivery viable without the farmer building it from scratch. *(Opportunity Solution Map, Opportunity 3 — Distribution)*

---

---

## Flow Connections: Where Consumer and Farmer Paths Meet

| Consumer Flow | Farmer Flow | Intersection |
|---|---|---|
| **Flow 1** "Find fresh food near me" | **Flow 1** "Get my farm discovered" | Consumer's personalised map surfaces the farmer's live profile — quality of farm story and pickup point setup determines whether the consumer stops or scrolls past |
| **Flow 2** "Order and collect my box" | **Flow 3** "Prepare and fulfill my orders" | Consumer's order confirmation triggers the farmer's order notification — the build-your-own box means farmer receives variable, not fixed, order content |
| **Flow 3** "Earn and redeem my rewards" | **Flow 2** "List my weekly harvest" | Seasonal dish proposals in the rewards flow are powered by the farmer's weekly harvest listing — accuracy of seasonal tags directly affects what the consumer sees and buys |
| **Flow 4** "Set up my recurring subscription" | **Flow 2** "List my weekly harvest" + **Flow 3** "Prepare and fulfill my orders" | Subscription auto-orders are generated from the farmer's weekly listing (auto-curated box) and land directly in the farmer's order dashboard as recurring orders — farmer benefits from predictable demand without extra admin |

---

*User's Flow — Urban Farming UX Practice-based Research, SRH*
*Personas: Lily · Markus · Ingrid (Consumers) + Farmer A / Farmer B (Farmers)*
*Product model: Discovery app + in-store shopping · Scenario A (digital-first) + Scenario B (physical-first via pop-up truck)*
