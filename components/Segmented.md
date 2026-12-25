# Segmented

Switches between two to four views of the same thing.

**You provide:** `label`, `options` (strings or `{value, label}`), `value`, `onChange`.

It changes what is shown at once and never submits a form. More than four choices: use a Field with `options`.

```html
<div class="ss-seg" role="group" aria-label="Period"><button aria-pressed="true">Week</button><button aria-pressed="false">Month</button></div>
```
