# Confirm

A delete button that asks once, right where it is.

**You provide:** `question`, `action` (the verb on the final button), `onConfirm`, and the first button's words as children.

Use it for one small thing that cannot be undone. If it can be undone, act at once and show a Note with Undo. If the reader needs to know more first, use Dialog.

`disabled` works as on a button. For an icon alone, pass `icon` and say it in `label`.

```html
<span class="ss-confirm" role="group"><span>Delete this trip?</span> <button class="ss-btn ss-btn-delete">Delete</button> <button class="ss-btn">Cancel</button></span>
```
