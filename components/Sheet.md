# Sheet

A panel that rises from the bottom edge, for details or choices that keep the page in view.

**You provide:** `open`, `onClose`, `title`, the content, and `modal` when the page behind must wait.

The React sheet is controlled: Close and Escape call `onClose` and it closes when you set `open` to false. Leave `open` true and it stays, for example while there are unsaved changes. Without `modal`, Escape works while focus is inside the sheet and the page behind stays usable. Focus moves into the sheet and returns when it closes.

It scrolls inside itself and takes at most 70% of the screen. Set `--ss-sheet-bottom` to keep it above a bar fixed to the bottom. For one question with two answers, use Dialog.

In plain HTML, open it with `show()` or `showModal()` and close it with `close()`.

```html
<dialog class="ss-sheet" aria-labelledby="t" open><div class="ss-sheet-head"><h2 id="t">Lake weekend</h2><button class="ss-btn ss-btn-icon ss-btn-ghost" aria-label="Close">×</button></div>Arrive Friday, leave Sunday.</dialog>
```
