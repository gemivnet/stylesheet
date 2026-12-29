# Using it in an app

The source is the public repository [gemivnet/stylesheet](https://github.com/gemivnet/stylesheet). Change it there, not on this page: a rebuild replaces this page's files.

```
npm install https://github.com/gemivnet/stylesheet/archive/refs/tags/v1.2.0.tar.gz
```

## Any web app

Import `stylesheet/stylesheet.css` once and set the two attributes:

```html
<html data-theme="paper" data-accent="pine">
```

In the installed CSS, `paper`, `crisp` and `soft` follow the device's light or dark setting. Add `-light` or `-dark` to fix one, for example from a settings switch.

## React

```jsx
import 'stylesheet/stylesheet.css'
import { Button, Panel } from 'stylesheet/react'
```

React 18 or newer.

## Svelte, or HTML from a server

Use the classes. Each component's guide shows its markup. A page with no build step can copy `dist/stylesheet.css` from the repository and link it.

## React Native

Read `stylesheet/tokens.json`. Every color has a value for all six themes, so a theme table is one line:

```js
const colors = (theme) => Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value[theme]]))
```

Follow Soft: 44px controls, pill buttons, 20px cards.

## Python desktop apps

Read the same `tokens.json` and set the values on the `ttk` styles. Use the `crisp-light` theme, whose corners matter least when the toolkit draws square ones.

## Moving an app over

1. Add the stylesheet and the two attributes.
2. Replace the app's own color variables with these tokens, then delete its `:root` block.
3. Swap buttons, fields, cards, tables and status labels for the classes. Delete the old rules as you go.
4. Look at every page in light, in dark, and at phone width.
