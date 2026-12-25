# BarChart

Amounts per period, stacked when there are several series.

**You provide:** `label` (a sentence), `labels`, `series` (`{label, values, color}`), `limit` with `limitLabel`, `format`, `height`. Colors are `data-` token names without the prefix.

Values must be zero or more. Three series at most, each keeping its color everywhere. Outside React, draw the same shapes with the `data-` tokens.

```html
<div class="ss-chart"><svg role="img" aria-label="Spending by month">…</svg></div>
```
