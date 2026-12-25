# Meter

A value against a limit. The part past the limit is orange, after a gap.

**You provide:** `label`, `value`, `max`, `text` (what a screen reader says), `mark` for where today falls.

Write the figures beside it; the bar alone is not enough. For progress with no limit, use words.

```html
<div class="ss-meter" role="meter" aria-label="Groceries" aria-valuemin="0" aria-valuemax="500" aria-valuenow="310"><div class="ss-meter-track"><div class="ss-meter-fill" style="width:62%"></div></div></div>
```
