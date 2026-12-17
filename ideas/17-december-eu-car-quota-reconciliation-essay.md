# The 250,000 against the 1 lakh - the reconciliation essay (WEAK)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/439d732a925f8122a281f813355e1b16 (the parent card; this is the article version of the same story)
**Source trend:** https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/ (2026-12-09)

## Where it would live

Nowhere as a standalone post. The reconciliation is section 01 of the quota ladder build, which shipped on 17 December 2026 at `builds/tools/eu-car-quota-ladder/`.

## What it is

A 1,000-word explainer on why the EU's own press release says the car quota is 250,000 while Indian reporting says 1 lakh rising to 1.6 lakh, and what each number counts. Published as an article rather than as a tool.

## How to build it

1) Quote the Council's 250,000 (9 December 2026) and the schedule's 100,000 to 160,000 (Autocar India, 16 December 2026).
2) Add Reuters' January figure of 160,000 ICE plus 90,000 EV as the mature pool.
3) Explain the three-way split: headline ceiling, year-one ICE pool, mature pools by fuel.
4) Stop there. The arithmetic that makes it useful lives in the tool.

Effort: 3 hours.

## How it earns

Display advertising at best. No purchase intent, no money page, no reason for a reader to act.

## Pros

- The confusion is real and it is the exact question a buyer asks in the week after a deal is signed.
- Three sources, all dated, all quotable - unusually clean sourcing for a T0 story.

## Cons

- **A pure explainer competes with every auto outlet that already wrote it**, and they had the newsroom first.
- No computation means no reason to link to it and no reason to come back.
- It decays in a week; the tool it duplicates lasts through the whole schedule.

## The fix

Do not publish it as an article. Ship the reconciliation as the first section of the tool - which is what happened - and let the FAQ block carry the long-tail question.

## Reuse

**reuse_as:** Section 01 of `/builds/tools/eu-car-quota-ladder/`, plus the six-question FAQ block in `draft.md`. Nothing is wasted; the prose is already in the build.
**revisit_after:** never (the essay shape is retired; the reconciliation lives in the tool)

## Keywords

india eu fta car quota 250000 or 1 lakh | india eu fta car quota explained | how many cars can eu import into india | india eu fta car duty 110 to 10 percent

Demand evidence: the card's own keyword set (Notion Pipeline, 17 December 2026). No measured volume; none printed.

## Data needed

Council of the EU press release, 9 December 2026; Autocar India schedule report, 16 December 2026; Reuters details of the deal, 27 January 2026. All three are public and already quoted in the build.

## Risk

Low. The only exposure is treating a headline number as a legal one; the piece must name the source of each figure and say the treaty text decides.

## Revival score

**4/10** - the reasoning is sound and the sources are clean, but the shape is wrong: as an article it is a week of traffic, as a tool section it is already earning. Four means "do not rebuild this as a post".
