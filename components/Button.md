# Button

A button that does one thing, named with a verb.

**You provide:** `variant`: `quiet` (default), `primary`, `ghost`, `danger` (starts a delete), `delete` (finishes one). `size="sm"` for table rows, `size="xs"` for a dense row on a desk (full height on a phone). `icon`, `href` for a link that looks like a button, and any button attribute.

Use one `primary` a view, for what the page is for. Start with a verb: “Save changes”, never “OK”. While it works, disable it and say so: “Saving…”.

```html
<button class="ss-btn ss-btn-primary">Save changes</button>
```
