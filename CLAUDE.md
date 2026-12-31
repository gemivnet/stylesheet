# Stylesheet

- `tokens.json`, `src/` and `components/` are the source. `dist/`, `icons/*.svg` and `out/` are built: run `npm run build`, `npm run check`, `npm run gallery`, `npm test` and `npm run test:browser` (set `CHROME`), and commit `dist/` and `docs/gallery.html`. React (`src/sheet.js`) and Svelte (`src/svelte/`) must write the same markup: a test compares them. What both must do the same goes in `src/behavior.mjs`.
- This repository is public. No personal data, host names, paths or names of private apps, in files or commit messages. Which app uses which accent lives in `private/`, which git ignores.
- `out/project/` holds the files for the design system page. The page is a copy: change things here and republish, never only there.
- Apps install a tag. A renamed token or class is a breaking change: new major version.
