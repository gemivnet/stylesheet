# Tabs

Sections of one page. Each tab is a link, so reload, Back and sharing keep the place.

**You provide:** `tabs` (`{label, href, count, current}`); `onSelect` if a router handles the click.

Use for sections of one thing. To switch how the same data is drawn, use Segmented.

```html
<nav class="ss-tabs" aria-label="Sections"><a href="?tab=life" aria-current="page">Life</a><a href="?tab=facts">Facts <span class="ss-count">18</span></a></nav>
```
