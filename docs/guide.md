Stylesheet is one design system in three styles. Every component works in all three, in light and dark. The apps it serves are tools people open every day to look something up or get something done, so the page stays quiet and the answer comes first.

## Pick a style and an accent

Set both on `<html>`, once per app, and never mix styles inside one app:

| Style | `data-theme` | Feel | Use it for |
| --- | --- | --- | --- |
| Paper | `paper-light`, `paper-dark` | Warm grey page, white cards, 14px corners | Reading and records: documents, money, plans |
| Crisp | `crisp-light`, `crisp-dark` | Cool grey, no shadows, 6 and 10px corners, tighter | Tools and dashboards: status, logs, control panels |
| Soft | `soft-light`, `soft-dark` | Peach white, pill buttons, 20px corners, 44px controls | Phone apps and anything meant to be fun |

- Set `data-accent` to one of `pine`, `blue`, `terracotta`, `azure`, `cobalt`, `royal`, `sky`, `marine`, `gold`, `coral`, `poppy`. The accent is how people tell apps apart. With none set it is `blue`.
- Two apps opened side by side should not both be blue. `azure`, `cobalt`, `royal`, `sky`, `marine` and `blue` look nearly alike; give a new app one of the others.

## Show less

- Put the answer first: one `text-hero` figure or one sentence, then the details.
- Cut any number nobody acts on. Four Stats in a row is the limit.
- Fold what most visits do not need into a Panel with `folds`.
- If a screen needs a legend to explain it, simplify the screen. Charts are the exception.

## Words

- Write plain, short sentences in sentence case. Uppercase labels are not used.
- Name buttons with a verb: “Save changes”, “Delete”, “Try again”.
- Say what happened: “Saved.”, “Contact deleted.”, “Undone.”
- An error says what went wrong and what to do: “Could not load the log: the server did not answer.” with a “Try again” button.
- Ask a delete question by name: “Delete the antenna?” Never “Are you sure?”
- Never cut a list silently: “Showing 50 of 312.” with “Show all”.
- No emoji and no exclamation marks. Soft may be warmer in tone, in words.

## Color

- `page` is the background, `surface` is every card, `sunken` is wells and hover.
- Text is `ink`, then `ink-2`, then `muted`. Nothing is lighter than `muted`.
- `accent` fills the one primary button and nothing else, with `on-accent` text. Links, the current tab, checked boxes, meters and focus use `accent-ink`.
- `good`, `warn`, `bad` and `info` mean status and nothing else, and always come with an icon or a word. Green and red are hard to tell apart for some people.
- Going over a limit is `data-orange`, not red. Red is for failures and deletes.
- `line` is decoration. Anything a person can press or type in has a `line-strong` border or a fill.

## Type

Everything uses the device's own font through `font-sans`, so nothing has to load. Figures are always tabular. Use `font-mono` for paths, IDs and logs only. Sizes are 56, 32, 28, 24, 18, 15, 13 and 12px; pick a style, never a size in between.

## Space, corners and shadow

- Space comes in seven steps, `space-1` to `space-7`. Between cards use `space-5`; inside a row use `space-2`.
- Corners come from the style, through the classes. Don't set a radius on a component.
- `shadow-float` is only for things over the page: dialogs, notes, tooltips. Cards use `shadow-card`, which is empty in Crisp.

## Layout and touch

- Pages are at most 1180px wide. Text is at most about 65 characters a line.
- Under 820px there is one column, the menu folds, and everything pressable is at least 44px tall.
- A wide table scrolls inside its card. The page never scrolls sideways.

## Focus and motion

- Keyboard focus is a solid 2px `accent-ink` ring with a 2px gap. Never remove it.
- Motion is limited to a fold turning and a note rising, both under 200ms, and both off when the device asks for less motion.

## Icons

Icons are 24px line drawings with a 2px round stroke. Use the `Icon` component so they take the text color; the files in `icons/` are the same drawings in a mid grey that shows on light and dark. There is no logo for the system itself: set the name in plain type.
