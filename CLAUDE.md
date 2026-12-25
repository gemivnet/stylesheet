# Stylesheet

- `tokens.json`, `src/` and `components/` are the source. `dist/`, `icons/*.svg` and `out/` are built: run `npm run build`, then `npm run check`, and commit `dist/`.
- This repository is public. No personal data, host names, paths or names of private apps, in files or commit messages. Which app uses which style lives in `private/`, which git ignores.
- `out/project/` holds the files for the design system page. The page is a copy: change things here and republish, never only there.
- Apps install a tag. A renamed token or class is a breaking change: new major version.
