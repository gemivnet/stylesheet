# DataTable

A table that sorts and says when it is not showing everything.

**You provide:** `columns` (`{key, label, number, render, sort}`), `rows` (with an `id`), `caption`, `defaultSort`, `pageSize` (50), `empty`.

Never cut a list short without saying so. Right-align numbers with `number`. Leave a missing value blank. A wide table scrolls inside its card, never the page.

```html
<div class="ss-table-wrap"><table class="ss-table"><thead><tr><th scope="col">Source</th><th scope="col" class="num">Year</th></tr></thead><tbody><tr><td>County ledger</td><td class="num">1910</td></tr></tbody></table></div>
```
