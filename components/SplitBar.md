# SplitBar

How one whole divides into two to five parts, with the figures under it.

**You provide:** `label`, `parts` (`{label, value, color}`), `total` as words, `format`.

Parts keep their order, so put them in one that means something. Empty parts are left out. For a value against a limit use Meter; for the same split over time use BarChart.

```html
<div class="ss-split"><div class="ss-split-bar" role="img" aria-label="Contacts: confirmed 210, waiting 60"><span style="flex-grow:210;background:var(--data-blue)"></span><span style="flex-grow:60;background:var(--data-orange)"></span></div><div class="ss-legend" aria-hidden="true"><span><i class="ss-swatch" style="background:var(--data-blue)"></i>Confirmed<b>210</b></span><span><i class="ss-swatch" style="background:var(--data-orange)"></i>Waiting<b>60</b></span><span>of 270</span></div></div>
```
