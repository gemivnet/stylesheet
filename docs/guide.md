Stylesheet is one design system and one component library. The apps it serves are tools people open every day to look something up or get something done, so the page stays quiet and the answer comes first.

## Set it up

Three attributes on `<html>`:

| Attribute | Values | |
| --- | --- | --- |
| `data-accent` | `pine`, `blue`, `terracotta`, `azure`, `cobalt`, `royal`, `sky`, `marine`, `gold`, `coral`, `poppy`, `plum`, `teal` | How people tell apps apart. None set is `blue`. |
| `data-density` | `compact`, none, `touch` | Compact for tables and control panels, touch for phone apps. |
| `data-theme` | none, `light`, `dark` | None follows the device. |

`azure`, `cobalt`, `royal`, `sky`, `marine` and `blue` look nearly alike; give a new app one of the others.

## Show less

- Put the answer first: one `Hero`, or one sentence, then the details. Never two heroes, and none on a dense page.
- Nothing gets its own card unless it has something to show. An empty section is one line, or absent.
- A card holds things that belong together, not one button or one number.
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
- No emoji and no exclamation marks. A phone app may be warmer in tone, in words.

## Color

- `ground` is the background: `page` with a trace of the accent. `surface` is every card, `raised` is every quiet button, `sunken` is wells and hover.
- Text is `ink`, then `ink-2`, then `muted`. Nothing is lighter than `muted`.
- `accent` fills the one primary button, with `on-accent` text. `hero` fills the hero card, with `on-hero` text. Nothing else is filled. Links, the current tab, checked boxes, meters and focus use `accent-ink`.
- `good`, `warn`, `bad` and `info` mean status and nothing else, and always come with an icon or a word. Green and red are hard to tell apart for some people.
- Going over a limit is `data-orange`, not red. Red is for failures and deletes.
- `line` is decoration. Anything a person can press or type in has a `line-strong` border or a fill.

## Type

Everything uses the device's own font through `font-sans`, so nothing has to load. Figures are always tabular. Use `font-mono` for paths, IDs and logs only. Sizes are 56, 32, 28, 26, 18, 16, 15, 13 and 12px; pick a style, never a size in between. The hero figure alone scales with its card.

## Space, corners and shadow

- Space comes in seven steps, `space-1` to `space-7`. Between cards use `space-5`; inside a row use `space-2`.
- Corners are tight: 8px on cards, 6px on controls, 4px on tags. Only the switch and dots are round. Don't set a radius on a component.
- `shadow-float` is only for things over the page: dialogs, menus, notes, tooltips. Cards use `shadow-card`, quiet buttons `shadow-control`. None of them needs a border.

## Layout and touch

- Pages are at most 1180px wide. Text is at most about 65 characters a line.
- Under 820px there is one column, the menu folds, and everything pressable is at least 44px tall.
- A wide table scrolls inside its card. The page never scrolls sideways.

## Focus and motion

- Keyboard focus is a solid 2px `accent-ink` ring with a 2px gap. Never remove it.
- Motion only answers a press or shows something opening. It is under 200ms, and off when the device asks for less motion.

## Icons

Icons are 24px line drawings with a 2px round stroke. Use the `Icon` component so they take the text color; the files in `icons/` are the same drawings in a mid grey that shows on light and dark. There is no logo for the system itself: set the name in plain type.
