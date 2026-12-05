# Business principles

*Yes/no rules for deciding what Travel Buddy builds, charges for and refuses.*

> **Proposed draft.** The product owner has not agreed to these yet.

## How to use

Written for people and for AI tools that draft a proposal or a scope for this product.

1. **Read the whole table first,** then answer every question. An answer of "no" is a conflict.
2. **Hard limit:** do not go against it. Say so, and offer a version that stays inside it. Only the product owner can change the limit itself.
3. **Default:** it can be traded off. Name the principle and the reason, and wait for the product owner to accept before recording it in `insights/project-log.md`.
4. **When two principles clash,** a hard limit beats a default; between two of the same level, the one higher in the table wins. A clash with the other principles page goes to the product owner.
5. **When unsure** whether a principle applies, or a fact is missing, ask. Do not invent the fact.
6. **When no principle covers the case,** follow the reasons given under the nearest one, and say that none covers it.

## Principle table

| ID | Principle | Level | Yes/no check for Travel Buddy |
|---|---|---|---|
| B1 | Trust is never sold | Hard limit | Is the ranking of tips free from any payment? |
| B2 | Meeting locals stays free | Hard limit | Can a traveller ask a local a question without paying? |
| B3 | Evidence before belief | Hard limit | Is every claim behind the decision backed by a source, or clearly marked as a guess? |
| B4 | Start from the traveller's problem | Default | Does the decision name the traveller problem it solves, with evidence? |
| B5 | Do the planning job well first | Default | Does this make planning better, or at least not delay it? |
| B6 | Fair to both sides | Default | Do we know what the local gets, and what it costs them? |
| B7 | Start small, spend where the traveller feels it | Default | Is there a smaller version that would answer the same question? |

---

# Details

## B1 · Trust is never sold

**It means:** tips are trusted because nobody pays to place them. Revenue must not change what a traveller sees as advice.

**Why:** people stop believing every tip once they suspect one was bought.

**Ask when evaluating:**
- Is the ranking of tips free from any payment?
- If something is paid for, does the traveller see that clearly?

**Signs of a violation:** a sponsored place mixed in with tips from locals; a paying partner moved up without a label.

**Example:** a paid plan unlocks extra planning tools and leaves the order of tips untouched. What is paid is not decided yet.

**Close to:** Google, "You can make money without doing evil".

## B2 · Meeting locals stays free

**It means:** a traveller never pays to ask a local for a suggestion.

**Why:** a fee would stand between travellers and the source they trust most.

**Ask when evaluating:**
- Can a traveller ask a local a question without paying?

**Signs of a violation:** a message limit that only payment removes.

**Example:** the paywall, whatever it ends up holding, does not sit in front of messaging.

**Close to:** Google, "Focus on the user and all else will follow".

## B3 · Evidence before belief

**It means:** what the team believes is written as a belief until real people confirm it. Targets nobody has agreed are called not confirmed.

**Why:** a guess repeated as a fact steers later decisions without anyone noticing.

**Ask when evaluating:**
- Is every claim behind the decision backed by a source, or clearly marked as a guess?
- Is there a way to find out we are wrong?

**Signs of a violation:** a simulated test reported as user proof; a target quoted as a baseline.

**Example:** treating "locals want to be guides" as unknown until locals are interviewed.

**Close to:** GOV.UK, "Design with data"; Amazon, "Dive Deep".

## B4 · Start from the traveller's problem

**It means:** work begins with something travellers struggle with, such as juggling many apps and copying information by hand, not with a feature the team likes.

**Why:** a feature nobody needs still costs time to build and to maintain.

**Ask when evaluating:**
- Does the decision name the traveller problem it solves, with evidence?
- Would a traveller notice if we did not build it?

**Signs of a violation:** a feature justified only by "competitors have it" or "it is easy to build".

**Example:** saving a tip straight into the trip plan, because travellers copy tips by hand today.

**Close to:** Google, "Focus on the user and all else will follow"; GOV.UK, "Start with user needs"; Amazon, "Customer Obsession".

## B5 · Do the planning job well first

**It means:** planning in one place is what surveyed travellers rated most important. It comes before widening the product.

**Why:** a weak core job is not rescued by more features around it.

**Ask when evaluating:**
- Does this make planning better, or at least not delay it?

**Signs of a violation:** new social features while saving and re-arranging a plan is still clumsy.

**Example:** finishing one-tap save and plan editing before adding journal extras.

**Close to:** Google, "It's best to do one thing really, really well"; GOV.UK, "Do less".

## B6 · Fair to both sides

**It means:** locals give their time and knowledge. The product must be worth it and safe for them, not only for travellers.

**Why:** without willing locals there is nobody to ask.

**Ask when evaluating:**
- Do we know what the local gets, and what it costs them?
- Can the local say no, block or leave easily?

**Signs of a violation:** locals receiving unlimited messages with no way to pause.

**Example:** a local sets when they are open to questions.

**Close to:** Amazon, "Success and Scale Bring Broad Responsibility".

## B7 · Start small, spend where the traveller feels it

**It means:** the product is at an early stage, so we test the cheapest version that can teach us something.

**Why:** at this stage the biggest risk is building the wrong thing.

**Ask when evaluating:**
- Is there a smaller version that would answer the same question?

**Signs of a violation:** months of building before a single real traveller has tried the idea.

**Example:** testing a clickable prototype before building messaging.

**Close to:** Amazon, "Frugality"; GOV.UK, "Iterate. Then iterate again".

---

# Sources

- Google. [*Ten things we know to be true*](https://about.google/philosophy).
- Amazon. [*Leadership Principles*](https://www.amazon.jobs/content/en/our-workplace/leadership-principles).
- GOV.UK. [*Government Design Principles*](https://www.gov.uk/guidance/government-design-principles).

How the page is written for AI tools (reasons given, a few hard limits, a stated priority, short checkable rules):

- Anthropic. [*Prompting best practices*](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) and [*Claude's constitution*](https://www.anthropic.com/constitution).
- OpenAI. [*Model Spec*](https://model-spec.openai.com/).
- [*AGENTS.md*](https://agents.md/).

Read on 3 December 2026. The principles above are written for Travel Buddy; the companies named did not write or endorse them, and "close to" only means the idea is similar.
