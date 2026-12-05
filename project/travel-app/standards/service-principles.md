# Service principles

*Yes/no checks for what Travel Buddy promises travellers and locals.*

> **Proposed draft.** The product owner has not agreed to these yet.

## How to use

Written for people and for AI tools that draft a screen, a flow or a message for this product.

1. **Read the whole table first,** then answer every question. An answer of "no" is a conflict.
2. **Hard limit:** do not go against it. Say so, and offer a version that stays inside it. Only the product owner can change the limit itself.
3. **Default:** it can be traded off. Name the principle and the reason, and wait for the product owner to accept before recording it in `insights/project-log.md`.
4. **When two principles clash,** a hard limit beats a default; between two of the same level, the one higher in the table wins. A clash with the other principles page goes to the product owner.
5. **When unsure** whether a principle applies, or a fact is missing, ask. Do not invent the fact.
6. **When no principle covers the case,** follow the reasons given under the nearest one, and say that none covers it.

## Principle table

| ID | Principle | Level | Yes/no check for Travel Buddy |
|---|---|---|---|
| S1 | Keep people safe and private | Hard limit | Is nothing about a person's location or trip shared without their choice? |
| S2 | Be dependable on the day | Hard limit | Is nothing the traveller saved lost when something fails? |
| S3 | Everyone can use it | Default | Does the screen pass the project's accessibility rules? |
| S4 | Value first, account later | Default | Can a visitor read a tip without signing up? |
| S5 | Solve the whole trip | Default | Does information move to the next step without retyping? |
| S6 | Plans can change, anywhere | Default | Can the plan be changed in a few taps on a phone? |
| S7 | Show where advice comes from | Default | Does each tip show who it is from and when? |
| S8 | Own the problem until it is solved | Default | Does every failure offer a next step? |

---

# Details

## S1 · Keep people safe and private

**It means:** meeting strangers and sharing a trip carry risk. Safety signals are visible, and the traveller and the local decide what is shared.

**Why:** a leaked location or trip can hurt someone, and it cannot be taken back.

**Ask when evaluating:**
- Is nothing about a person's location or trip shared without their choice?
- Can someone report or block from where the problem happens?

**Signs of a violation:** a trip or journal that is public by default; a live location shown without asking.

**Example:** a journal is private until its owner picks who sees it.

**Close to:** GOV.UK Service Standard, "Create a secure service which protects users' privacy"; Ritz-Carlton Service Values, protecting guest privacy.

## S2 · Be dependable on the day

**It means:** the moment of travel cannot be repeated, so saving and reading must not fail silently.

**Why:** something lost during a trip often cannot be recreated.

**Ask when evaluating:**
- Is nothing the traveller saved lost when something fails?

**Signs of a violation:** a save that looks done but is gone later.

**Example:** "Not saved yet, will retry when you are online".

**Close to:** GOV.UK Service Standard, "Operate a reliable service".

## S3 · Everyone can use it

**It means:** the service works for people with different abilities, languages and connections. The detailed rules are in the accessibility page of Context.

**Why:** a service that some travellers cannot read or tap has failed them.

**Ask when evaluating:**
- Does the screen pass the project's accessibility rules?

**Signs of a violation:** meaning shown by colour alone; text too small to read outdoors.

**Example:** a status shown with a word and an icon, not only a colour.

**Close to:** GOV.UK Service Standard, "Make sure everyone can use the service"; GOV.UK, "This is for everyone".

## S4 · Value first, account later

**It means:** a visitor can see useful tips before being asked to register. We ask only when the action needs an account.

**Why:** people who have seen no value yet have no reason to register.

**Ask when evaluating:**
- Can a visitor read a tip without signing up?
- After signing up, is the interrupted action completed?

**Signs of a violation:** a sign-up wall on opening; the tip lost after registration.

**Example:** the sign-up step appears on Save, then the tip is saved.

**Close to:** GOV.UK Service Standard, "Make the service simple to use".

## S5 · Solve the whole trip

**It means:** discovering, asking, planning and remembering are one journey. The traveller does not carry information between parts by hand.

**Why:** copying between tools is the problem the product exists to remove.

**Ask when evaluating:**
- Does information move to the next step without retyping?

**Signs of a violation:** a suggestion from a local that has to be copied into the plan.

**Example:** a place suggested in chat can be added to the plan in one tap.

**Close to:** GOV.UK Service Standard, "Solve a whole problem for users" and "Provide a joined up experience across all channels".

## S6 · Plans can change, anywhere

**It means:** most surveyed travellers plan loosely and adjust after arriving, often on the move and with a weak connection.

**Why:** a plan that cannot bend stops being used once the trip starts.

**Ask when evaluating:**
- Can the plan be changed in a few taps on a phone?
- Is a saved plan still readable with no connection?

**Signs of a violation:** a rigid timetable that breaks when one stop moves; a blank screen offline.

**Example:** moving a stop to another day without rebuilding the day.

**Close to:** GOV.UK, "Understand context".

## S7 · Show where advice comes from

**It means:** a traveller can judge a tip: who shared it and how recent it is.

**Why:** a tip can only be judged when its source and age are known.

**Ask when evaluating:**
- Does each tip show who it is from and when?
- Is a guess or an automatic result labelled as such?

**Signs of a violation:** an unlabelled score; an old tip presented as current.

**Example:** "Shared by a local, March" under a tip.

**Close to:** GOV.UK, "Make things open: it makes things better".

## S8 · Own the problem until it is solved

**It means:** when something goes wrong, the traveller is told what happened and what to do next, and does not have to explain twice.

**Why:** a dead end leaves the traveller alone in an unfamiliar place.

**Ask when evaluating:**
- Does every failure offer a next step?
- Can the traveller tell what happened to their report?

**Signs of a violation:** a report that disappears; an unanswered question with no other option.

**Example:** if a local does not reply, the app suggests another local or saved tips.

**Close to:** Ritz-Carlton Service Values, owning and resolving guest problems.

---

# Sources

- GOV.UK. [*Service Standard*](https://www.gov.uk/service-manual/service-standard).
- GOV.UK. [*Government Design Principles*](https://www.gov.uk/guidance/government-design-principles).
- The Ritz-Carlton Leadership Center. [*Foundations of our brand*](https://ritzcarltonleadershipcenter.com/about-us/about-us-foundations-of-our-brand/) (Service Values).

How the page is written for AI tools (reasons given, a few hard limits, a stated priority, short checkable rules):

- Anthropic. [*Prompting best practices*](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) and [*Claude's constitution*](https://www.anthropic.com/constitution).
- OpenAI. [*Model Spec*](https://model-spec.openai.com/).
- [*AGENTS.md*](https://agents.md/).

Read on 3 December 2026. The principles above are written for Travel Buddy; the companies named did not write or endorse them, and "close to" only means the idea is similar.
