# Field

A labelled text box, number, select or text area.

**You provide:** `label`, then `hint` or `error`. `options` makes it a select, `multiline` a text area. `prefix` and `suffix` hold units. Any input attribute passes through.

Always show the label; a placeholder is not one. An error says what is wrong and what to do: “June has 30 days. Pick another date.”

```html
<div class="ss-field"><label class="ss-label" for="n">Trip name</label><input class="ss-input" id="n" aria-describedby="nd"><p class="ss-hint" id="nd">Shown at the top.</p></div>
```
