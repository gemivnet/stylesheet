# Stylesheet

One design system in three styles, for small self-hosted apps.

![Buttons, fields, a table and a chart in the Paper, Crisp and Soft styles](docs/light.png)

- **Three styles.** Paper for reading and records, Crisp for tools and dashboards, Soft for phone apps. Every component works in all three, in light and dark.
- **Eleven accents.** Each app picks one, so you can tell them apart.
- **24 components** as plain CSS classes, with thin React wrappers.
- **The device's own font.** Nothing to download, works offline.
- **Checked contrast.** `npm run check` tests every text and background pair in all six themes: 4.5:1 for text, 3:1 for control borders and chart marks.

## Use it

```
npm install https://github.com/gemivnet/stylesheet/archive/refs/tags/v1.0.1.tar.gz
```

```html
<html data-theme="paper" data-accent="pine">
```

```js
import 'stylesheet/stylesheet.css'
import { Button } from 'stylesheet/react' // only if the app uses React
```

`data-theme` is `paper`, `crisp` or `soft`, and follows the device's light or dark setting. Add `-light` or `-dark` to fix one. `data-accent` is one of `pine`, `blue`, `terracotta`, `azure`, `cobalt`, `royal`, `sky`, `marine`, `gold`, `coral`, `poppy`.

No build step? Copy `dist/stylesheet.css` and link it. Svelte, React Native and desktop apps are covered in [docs/adopting.md](docs/adopting.md).

## Read next

- [docs/guide.md](docs/guide.md): how to choose, and the rules for words, color, type and layout
- [components/](components): what each component is for, with its markup

![The same components in dark](docs/dark.png)

## Change it

Edit `tokens.json`, `src/` or `components/`, then run `npm run build` and `npm run check`, and commit `dist/` with the change. There is nothing to install.

## License

AGPL-3.0-only. See [LICENSE](LICENSE).
