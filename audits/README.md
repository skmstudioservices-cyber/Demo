# Weekly site audit

Every week, every site in the portfolio, measured against the same table: reach, impressions, clicks, CTR, position, and what to change to earn more. The point is not a report — it is an ordered work list with dates.

Live: <https://skm-lab.pages.dev/audits/>

## Layout

```
audits/
  index.html              list of every audit, newest first
  README.md               this file — method, cadence, the four numbers that matter
  template.md             the shape of a weekly report
  <YYYY-MM-DD>/
    weekly.md             the report
    data.json             the raw pull, so any number can be re-checked
```

## The four numbers

| Number | Where it comes from | What it tells you |
|---|---|---|
| Impressions | Search Console, 28-day window | Is there demand? |
| CTR | clicks ÷ impressions | Are the titles earning the click? |
| Average position | Search Console | Is the page ranking, or just being shown? |
| Clicks | Search Console | What actually arrived |

Revenue and engagement join the table once GA4 is joined to the same property list. Until then those columns stay empty rather than guessed.

## Rules

1. **A finding needs a number and a date.** "Improve the meta description" is not a finding; "28,852 impressions at 0.24% CTR" is.
2. **Every recommendation carries a build window and a cash-out date.** A fix with no deadline is a wish.
3. **Rank findings by money, not by how interesting they are.** A 0.24% CTR on 28,852 impressions beats a clever new page every time.
4. **No new sites until the demand in hand is converted.** The long tail is allowed to stay dead.
5. **Never mark a number Unknown and move on.** Say which tool returned nothing and what it means.
