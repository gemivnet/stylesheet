# Dialog

One question that has to be answered before going on.

**You provide:** `open`, `onClose`, `title` (the question), a sentence as children, `actions`. `still` draws it in place, for previews only.

Put Cancel first and the verb last. Say what will not be lost. Don't put long forms in one.

`closeOutside` closes it on a press outside. Leave it off when something typed would be lost.

```html
<dialog class="ss-dialog" aria-labelledby="t"><h2 id="t">Delete the antenna?</h2><p>Its 42 contacts stay in the log.</p><div class="ss-dialog-actions"><button class="ss-btn">Cancel</button><button class="ss-btn ss-btn-delete">Delete</button></div></dialog>
```
