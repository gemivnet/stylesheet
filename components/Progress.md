# Progress

How far a job or a goal is, from nothing to all of it.

**You provide:** `label`, `value`, `max` (100 unless given), `text` for a screen reader, `behind` for what is started and not finished.

Write the figures beside it; the bar alone is not enough. For a value against a limit that can be passed, use Meter. When the end is not known, say what is happening in words.

```html
<div class="ss-progress" role="progressbar" aria-label="Confirmed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="34"><div class="ss-progress-behind" style="width:61%"></div><div style="width:34%"></div></div>
```
