# Note

Says what just happened at the bottom of the screen, then goes away.

**You provide:** `tone`, the words, `onUndo`. Put notes in one `.ss-notes` container with `aria-live="polite"`. The app removes them: 5 seconds, 12 with Undo, 15 for a failure.

“Saved.” is enough. Offer Undo in place of a question whenever the action can be reversed.

```html
<div class="ss-notes" aria-live="polite"><div class="ss-note" role="status">Contact deleted. <button>Undo</button></div></div>
```
