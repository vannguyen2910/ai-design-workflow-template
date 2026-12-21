---
type: "opportunity-solution-tree"
title: "Opportunity Mapping"
stage: "Define"
status: "draft"
summary: "The same five opportunities mapped three ways: from the outcome (eleven solutions to compare), from the problem statement (how-might-we questions and design bets) and along the traveller journey. The first test is planning in one place."
takeaways:
  - "A product does not have one opportunity map: the same five opportunities can start from the outcome, from the problem statement or from the journey."
  - "Planning flexibly in one place is the best place to test first: it ranks first, has high impact, sits right before the Save sign-up and shows up at the lowest point of the journey."
  - "Confidence is lowest for the trip record (a wish, not yet behaviour) and for connecting with locals, which depends on a supply side nobody has researched."
supports:
  - "[[I1]]"
  - "[[I2]]"
  - "[[I3]]"
  - "[[I4]]"
  - "[[I5]]"
media:
  - "opportunity-mapping-diagram/opportunity-map.html"
embed: true
---
The same five opportunities, mapped three ways. Each map starts from a different place and answers a different question, and the maps are in one picture with a tab for each.

The ranking follows the survey of young travellers, mostly in Asia, so it is a starting order, not a proven one.

## Three ways to map the same opportunities
A product does not have one opportunity map. The same five opportunities can be drawn from three starting points.

| Map | Starts from | The question it answers |
|---|---|---|
| 1. Outcome | The result the team wants: visitors who press Save sign up | Which opportunity and solution moves that number? |
| 2. Problem statement | The problem: travellers piece a trip together across many tools and sources they cannot fully trust | Which questions should we ask, and which bets do we test under each? |
| 3. Journey | The five stages of the traveller journey | Where in the trip does each opportunity show up? |

## Map 1: from the outcome
Top to bottom: outcome, opportunity (a user need), solution, assumption to test. Each opportunity has two or more solutions to compare.

### Desired outcome
More visitors who press Save go on to sign up. Target: 25% or more of the visitors who press Save. Baseline: none yet. Status: **not confirmed**, because the project has no product owner to agree the number.

### Opportunities
| # | Opportunity | Affected users | Evidence | Impact | Confidence |
|---|---|---|---|---|---|
| 1 | Travellers need to plan flexibly in one place, because they copy by hand between many tools and part of the plan changes on the spot | Travellers who plan a trip, before and during it | Survey and interview. Planning is the feature ranked first of four | High | High |
| 2 | Travellers need local tips they can judge as honest, because they trust a place only when unrelated sources agree | Travellers who look for places off the usual list | Survey and interview. Most had been let down by a highly rated place | High | High |
| 3 | Travellers need a trip record that does not depend on writing it, because most stop within a day or two | Travellers who want to remember a trip | Survey and interview. It is a stated wish, and nobody was seen using a journal | Medium | Low |
| 4 | Travellers need to ask locals for advice safely and for free, because they only do it when they can see who the person is | Travellers open to meeting locals | Survey only. No local was asked | Medium | Low |
| 5 | Travellers need to see what the app gives before they pay or share location, because price is the main reason they stop before trying | New visitors who have not signed up | Survey and interview. Nobody has measured where people leave | High | High |

### Solutions
| Solution | Serves opportunity | Biggest assumption | Cheapest way to test |
|---|---|---|---|
| One-tap save with AI itinerary import | 1 | People paste an AI plan into the app instead of keeping it in their own notes | Prototype test: bring a chatbot itinerary into the trip plan |
| Living shortlist | 1 | A reorderable list fits both detailed and loose planners | Not decided yet |
| Offline access | 1 | Planning content is needed when there is no signal | Not decided yet |
| Tips show who wrote them and how many agree | 2 | People read the author and the agreement before they decide | Prototype test: find a food tip and save it into a trip |
| Safety notes on places | 2 | Recent notes from travellers are trusted without a known author | Not decided yet |
| Self-building journal | 3 | People accept background logging if they can edit what it recorded | Prototype test: find the record after the trip |
| Private by default, shared with chosen people | 3 | Private first is enough to make people willing to record | Prototype test: share the journal with one friend only |
| Two-way exchange with verified profiles | 4 | Enough locals want to take part | Prototype test: find a local and get in touch; the supply side still needs its own research |
| Interest and style matching | 4 | A shared interest is enough to start a conversation | Not decided yet |
| Browse free, ask for sign-up only when saving | 5 | People sign up at the moment they save, once they have seen value | Prototype test: save a tip and watch the sign-up step |
| Free core with paid extras | 5 | People who do not pay for the core still stay | Not decided yet |

### Where to test first
Start with opportunity 1, plan flexibly in one place. It ranks first, has high impact and sits right before the Save sign-up in the outcome. Test two solutions first: one-tap save with AI itinerary import, and the living shortlist. Record the result once there is a decision.

### Tree
```
Outcome: visitors who press Save sign up (25% or more, not confirmed)
├── 1 Plan flexibly in one place              (survey and interview)
│   ├── One-tap save with AI itinerary import
│   │   └── Assumption: people paste an AI plan into the app instead of their own notes
│   ├── Living shortlist
│   │   └── Assumption: a reorderable list fits both detailed and loose planners
│   └── Offline access
│       └── Assumption: planning content is needed when there is no signal
├── 2 Tips they can judge as honest           (survey and interview)
│   ├── Tips show who wrote them and how many agree
│   │   └── Assumption: people read the author and the agreement before they decide
│   └── Safety notes on places
│       └── Assumption: recent notes from travellers are trusted without a known author
├── 3 A trip record without the effort        (survey and interview)
│   ├── Self-building journal
│   │   └── Assumption: people accept background logging if they can edit what it recorded
│   └── Private by default, shared with chosen people
│       └── Assumption: private first is enough to make people willing to record
├── 4 Asking locals safely and for free       (survey only)
│   ├── Two-way exchange with verified profiles
│   │   └── Assumption: enough locals want to take part
│   └── Interest and style matching
│       └── Assumption: a shared interest is enough to start a conversation
└── 5 See value before paying or sharing      (survey and interview)
    ├── Browse free, ask for sign-up only when saving
    │   └── Assumption: people sign up at the moment they save, once they have seen value
    └── Free core with paid extras
        └── Assumption: people who do not pay for the core still stay
```

## Map 2: from the problem statement
Start from the problem, break it into the opportunities, and ask each one as a how-might-we question. Under each question sit the design bets to test. This map has fewer, sharper bets than map 1, which compares eleven solutions.

### Problem statement
Travellers piece a trip together across many tools and sources they cannot fully trust.

The full list of problem statements, with the evidence behind each, is in the problem brief.

### Questions and design bets
| # | How might we | Design bet to test |
|---|---|---|
| 1 | Help travellers plan flexibly in one place? | One-tap save and AI itinerary import, with no copying by hand |
| 2 | Make local tips feel trustworthy? | Tips show who wrote them and how many people agree |
| 3 | Keep a trip record without the effort? | A self-building journal that users find without a guide; private by default, shared with chosen people |
| 4 | Connect with locals safely and for free? | A two-way exchange with verified profiles |
| 5 | Lower the barriers to a first try? | Browse free, ask for sign-up only when saving |

The bets are the project's design hypotheses, reworded without codes. Start with question 1.

## Map 3: along the journey
Start from the five stages of the traveller journey and place each opportunity where it shows up. The same opportunity can appear at more than one stage.

| Stage | How they feel | Opportunities that show up |
|---|---|---|
| Awareness | Curious, but wary | Local tips they can judge as honest |
| Consideration | Confident when sources agree | Local tips they can judge as honest; seeing value before paying or sharing location |
| Decision | Tired of copying by hand (lowest point) | Planning flexibly in one place; seeing value before paying or sharing location |
| Service | Free and confident | Planning flexibly in one place; asking locals safely and for free |
| Loyalty | Regret for lost details | A trip record without the effort |

Planning flexibly in one place shows up at the lowest point of the journey, Decision, and again at Service. That is a second reason to test it first.

## What this cannot tell us
The ranking comes from a small survey of young travellers, mostly in Asia, and one interview, so it is a starting order and not a proven one. Both sources are what people say, not what they do. The outcome target is not confirmed, and no solution has been measured yet. Connecting with locals depends on locals taking part, and no local has been asked. The journey map follows one persona, so it does not show where the other two would place these opportunities. The three maps reflect what is known now and need updating as new evidence arrives.
