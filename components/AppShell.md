# AppShell

The frame of an app: menu on the left, page on the right. When the frame is under 820px wide the menu folds into a top bar.

**You provide:** `name`, `logo`, `home`, `nav` (`{label, href, icon, count, current}`), and the page as children.

Keep the menu to about seven rows. In plain HTML, the Menu button toggles `data-open` on `.ss-side` and its own `aria-expanded`.

`onSelect(link)` replaces following the link, for an app that changes pages by itself. A press with Ctrl or Command still opens a new tab.

```html
<div class="ss-shell"><div class="ss-shell-in"><aside class="ss-side"><div class="ss-side-top"><a class="ss-brand" href="/">Name</a><button class="ss-btn ss-menu-btn" aria-expanded="false">Menu</button></div><nav class="ss-nav" aria-label="Main"><a href="/" aria-current="page">Overview</a></nav></aside><main class="ss-main">…</main></div></div>
```
