# Using it in an app

The source is the public repository [gemivnet/stylesheet](https://github.com/gemivnet/stylesheet). Change it there, not on this page: a rebuild replaces this page's files.

```
npm install https://github.com/gemivnet/stylesheet/archive/refs/tags/v2.0.0.tar.gz
```

## Any web app

Import `stylesheet/stylesheet.css` once and set the accent. Coming from 1.x: [upgrading.md](upgrading.md).

```html
<html data-accent="pine">
```

The page follows the device's light or dark setting. Set `data-theme` to `light` or `dark` to fix one, for example from a settings switch. Add `data-density="compact"` or `"touch"` if the app needs it.

## React

```jsx
import 'stylesheet/stylesheet.css'
import { Button, Panel } from 'stylesheet/react'
```

React 18 or newer.

## Svelte

```svelte
<script>
  import 'stylesheet/stylesheet.css'
  import { Button, Panel } from 'stylesheet/svelte'
</script>
```

Svelte 5.29 or newer. Same names and props as React; anything that takes a node takes a string or a snippet, and values take `bind:` (`bind:value`, `bind:checked`, `bind:open`).

## HTML from a server

Use the classes; [gallery.html](gallery.html) shows the markup of every part. A page with no build step can copy `dist/stylesheet.css` from the repository and link it.

## React Native

Read `stylesheet/tokens.json`. Every color has a value for `light` and `dark`, so a theme table is one line:

```js
const colors = (theme) => Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value[theme]]))
```

Follow `touch`: 48px controls with 8px corners, cards with 10px corners.

## Python desktop apps

Read the same `tokens.json` and set the values on the `ttk` styles. Use the `light` or `dark` values.

## Moving an app over

1. Add the stylesheet and the two attributes.
2. Replace the app's own color variables with these tokens, then delete its `:root` block.
3. Swap buttons, fields, cards, tables and status labels for the classes. Delete the old rules as you go.
4. Look at every page in light, in dark, and at phone width.
