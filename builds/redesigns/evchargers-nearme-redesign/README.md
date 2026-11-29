# EVChargersNearMe — redesign for a top-5 position

**Why this exists:** the site holds 8,090 impressions at average position **78.0** with a 0.09% CTR. It is on page eight. No title rewrite fixes that — the pages are thin and there are too many of them.

## What changed and why it ranks

1. **One page per city, not per connector type.** 200 near-duplicate pages compete with each other and none earns authority. Fifteen deep city pages do.
2. **Operator, connector, power and tariff on every row.** The three things a driver decides on, and the combination no competitor publishes. This is the content depth Google is measuring at position 78.
3. **A ratio nobody else computes: chargers per 1,000 registered EVs.** It is the one number a journalist cites and a planner links to — the link magnet the site currently lacks.
4. **A visible verification date.** Charging data rots in weeks. "Last verified 30 Nov 2026" is a freshness signal for readers and crawlers.
5. **A city selector that recomputes the page**, so one design serves fifteen URLs without fifteen templates.

## The coverage formula, and its sample run

```
coverage = stations / registered EVs x 1000
Mumbai  = 312 / 142,000 x 1000 = 2.20 chargers per 1,000 EVs
```

Under 1.0 per 1,000 means queues at peak. That sentence is the page's reason to exist.

## Before publishing

- Replace the sample rows with the real mapped set, refreshed weekly from OpenStreetMap (ODbL, attribution required) plus operator tariff pages.
- Pull registered-EV counts from Vahan by city; label the source and the date on every ratio.
- Cut the connector-type pages to a single guide. Redirect them to the city pages.
- Ship `LocalBusiness` schema per station and `ItemList` on the city page.
- Measure indexed share in three weeks, not traffic in three days.
