# Stylesheet

One design system and component library, for small self-hosted apps.

- **48 components** as plain CSS classes, with React and Svelte 5 parts that write the same markup. See them all in [docs/gallery.html](docs/gallery.html).
- **Light and dark**, following the device.
- **Thirteen accents.** Each app picks one, so you can tell them apart.
- **Three densities:** compact for control panels, regular, and touch for phone apps.
- **The device's own font.** Nothing to download, works offline.
- **Checked contrast.** `npm run check` tests every text and background pair: 4.5:1 for text, 3:1 for control borders and chart marks.

## Use it

```
npm install https://github.com/gemivnet/stylesheet/archive/refs/tags/v2.0.1.tar.gz
```

```html
<html data-accent="pine">
```

```js
import 'stylesheet/stylesheet.css'
import { Button } from 'stylesheet/react' // or 'stylesheet/svelte'
```

No build step? Copy `dist/stylesheet.css` and link it. React Native and desktop apps are covered in [docs/adopting.md](docs/adopting.md).

## Read next

- [docs/guide.md](docs/guide.md): how to choose, and the rules for words, color, type and layout
- [docs/upgrading.md](docs/upgrading.md): from 1.x to 2.0
- [components/](components): what each component is for, with its markup

## Change it

Edit `tokens.json`, `src/` or `components/`. Then `npm install` once, and `npm run build`, `npm run check`, `npm run gallery`, `npm test` and `npm run test:browser` (`CHROME` is the path of a Chrome if none is installed). Commit `dist/` and the gallery with the change.

## License

AGPL-3.0-only. See [LICENSE](LICENSE).
