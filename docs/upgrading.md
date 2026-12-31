# From 1.x to 2.0

Paper, Crisp and Soft are one look now. Most `ss-` classes and all React parts keep their names.

| 1.x | 2.0 |
| --- | --- |
| `data-theme="paper"`, `"crisp"`, `"soft"` | no `data-theme`: follows the device |
| `data-theme="paper-light"` and the like | `data-theme="light"` |
| `data-theme="paper-dark"` and the like | `data-theme="dark"` |
| Crisp for dense tools | `data-density="compact"` |
| Soft for phone apps | `data-density="touch"` |
| `[data-theme^='soft']`, `[data-theme$='-dark']` in your CSS | `[data-density='touch']`, `[data-theme='dark']` |
| `tokens.json` values under `paper-light`, `crisp-light`, `soft-light` | `light` (and `dark`) |
| `background: var(--page)` on the page | `var(--ground)`, the page color with a trace of the accent |
| `--radius-2xl` | gone: `--radius-lg` for cards |
| `--radius-sm` 6, `md` 8, `lg` 10, `xl` 14 | 4, 6, 8, 10 |
| `--control-sm` 28, `--control-md` 32 | 32, 40 |
| `--control-lg` 44px | `--control-touch`; `--control-lg` is 48px |
| Borders on buttons, cards, tags and banners | gone: shadows and fills. Drop rules that set `border-color` on them. |
| `ThreeStyles` | `BothModes` |

A theme saved in the browser as `soft-dark` must be read as `dark`: map old values when you load them.

## Then use less

1. Merge cards. Nothing gets a card unless it has something to show; one button or one number is not a card.
2. Give the page its one `Hero` if it has one main figure. A dense page has none.
3. Replace the page's own menu with `NavBar` (up to seven links), `AppShell` (more) or `BottomBar` (phone apps).
4. Delete your own copies of what is here now: popover, menu, command palette, file drop, steps, toolbar, breadcrumbs, search field, notes queue.
5. In Svelte, import parts from `stylesheet/svelte`.
