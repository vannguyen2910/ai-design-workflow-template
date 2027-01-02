---
type: "test-plan"
title: "Test plan"
stage: "Deliver"
status: "draft"
summary: "Five tasks for three to five buyers: find a pick-up place, place an order, start a weekly bag, collect it and pause it. Not run yet."
takeaways:
  - "Every task is a situation, so the wording does not show where to tap."
  - "Pass marks are proposed before the test and wait for the owner's confirmation."
supports: ["I1","I2","I3","I6"]
card_url: "#/test-plan"
---
> **Draft, not run yet.** The pass marks are proposals. Confirm or change them before the first session, and leave them alone once results come in.

## What we want to find out

**Can a first-time buyer find a pick-up place that fits their week and get an order to the point of collecting it, without help?**

We believe that showing places and opening times in one list, with pick up along the way, removes the two biggest obstacles in the survey: not knowing where to buy, and places that do not fit the routine.

**What would change our mind:** if fewer than three in five people find a fitting place, or place the order, without help, we redesign that part of the flow before building anything else.

The test shows whether people can use the prototype. It cannot show whether they would buy, pay these prices or come back.

## Goals, signals and metrics

| Goal: the buyer can... | Signal: what we watch for | Metric |
|---|---|---|
| Find a place that fits their week | Reads the days and hours before choosing; names a place they could really get to | Done without help; time until they name a place |
| Order food and know who grew it | Names the farm before paying; the order has the right place, day and food | Done without help; number of wrong turns |
| Understand a weekly commitment | Says in their own words that the charge repeats, and how much it is | The price and the repeat are both named before paying |
| Collect the order | Goes straight to what they would show at the stall | Done without help; time until the code is on screen |
| Stay in control of the weekly bag | Pauses instead of cancelling, and knows how to start again | Done without help; number of people who cancel by mistake |
| Feel confident using it | Hesitates little, and rates the tasks as easy | Ease rating after each task (1 very hard, 7 very easy); System Usability Scale at the end |

### Proposed pass marks

There is no earlier result to compare with, so this round becomes the baseline.

| Metric | Pass | Redesign |
|---|---|---|
| Each task done without help | At least four in five people | Fewer than three in five |
| Price and repeat both named before paying | Everyone | Anyone pays without knowing it repeats |
| Ease rating | Middle score of 5 or more | Middle score of 3 or less |
| Time and wrong turns | No pass mark; note where people slow down | |
| System Usability Scale | No pass mark; compare with the next round | |

Anything between the two columns is unclear: look at what happened and test again. With three or four people, describe each person's result instead of using these marks.

## Tasks

Read each situation aloud, then stay silent. Do the tasks in this order, because the later ones need the weekly bag from the third.

### 1. Find a place

> "You work on weekdays until five. You have heard that farms in the city sell fresh food, but you don't know where. Find a place you could get to after work, and tell me when you would go."

- **Done when:** they name a place open after five on a weekday, and a day it is open.
- **Time limit:** 4 minutes
- **Ask afterwards:** "How did you decide on that place?"

### 2. Order for dinner

> "You want to cook with fresh spinach this week. Get some, so that you can collect it at the place you just chose. Before you pay, tell me who grew it."

- **Done when:** they name the farm, and the order is placed with spinach, at that place, on a day and time it is open.
- **Time limit:** 6 minutes
- **Ask afterwards:** "What were you checking before you paid?"

### 3. Arrange food for every week

> "There are three of you at home, and you would like fresh vegetables regularly without choosing them each time. Set that up. Just before you pay, stop and tell me in your own words what you are agreeing to."

- **Done when:** they chose a bag that feeds three, and say both the price and that it repeats every week. Then let them finish paying.
- **Time limit:** 5 minutes
- **Ask afterwards:** "What do you expect to happen next week?"

### 4. Collect it

*Before this task, take the phone and go back to the Home screen.*

> "It is the day you collect your food. You are standing in front of the seller. Show them what they need to find your order."

- **Done when:** the pick-up code is on the screen.
- **Time limit:** 2 minutes
- **Ask afterwards:** "What did you expect to see there?"

### 5. Go on holiday

> "You are away for the next two weeks and don't want food waiting for you. You do want it again when you are back. Sort that out."

- **Done when:** the weekly bag is paused, and they can say how they would start it again. Cancelling counts as not done.
- **Time limit:** 3 minutes
- **Ask afterwards:** "What do you think happens to your next bag now?"

## How to record a task

- **Without help:** reached the "done when" line alone, within the time limit.
- **With help:** got there after a hint. Give one only after a full minute stuck, and ask "What are you thinking?" first.
- **Not done:** gave up, ran out of time, or believed they were finished when they were not.
- **Wrong turn:** opened a screen that does not lead to the goal, or had to undo a choice.

Write down what they did and said, word for word where you can. Leave the reasons for later.

## Who to invite

Three to five people who buy the food for their household, read English comfortably and use a phone for everyday things. Leave out anyone who worked on this project or has seen the prototype. Try to include at least one person over 55, since half of the survey respondents were.

**Two questions to check they fit:**

1. "Who bought the groceries in your home in the last two weeks?" They should have done at least part of it.
2. "When did you last buy food from a market or directly from a farm?" Any answer is fine; aim for a mix of regular and rare buyers.

If you can only find friends, write that down as a limit of the test: friends tend to be kind.

Before each session, say what you record, why, and who will see it, including any AI tool that helps with the notes. Record only if they agree; otherwise take notes by hand. Use participant codes instead of names.

## Before the first session

**Choose where to run it.** The empty starting cart and the pick-up code inside the order are not in the published version yet. Publish them first, or run the sessions on your own computer. Without them, tasks 2 and 4 cannot be tested fairly.

**Leave this one in and watch it.** Checkout does not say that the weekly bag repeats. Task 3 shows whether real buyers notice.

**Prepare:**

- Open [the prototype](../prototype/e2e-high-level-flow/urban-farm/screens/onboarding.html) in a new private window for each person, so nothing is left from the previous session.
- Hand out a made-up name, email and test card. Nobody should type their own details.
- Say that the prices, places and dates are examples, and that "today" in the prototype is Saturday 18 July 2026.
- Do one trial run with someone outside the team. Reword any task they misread, and check that it all fits in 45 minutes.

## What this test cannot tell us

- How common a problem is: three to five people show the big problems, not percentages.
- Whether the farmers' side works. Only buyers are tested.
- Whether people would really make the trip to a stall.
- Whether it works with a screen reader. That needs its own check.
