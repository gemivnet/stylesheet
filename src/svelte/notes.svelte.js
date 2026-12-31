import { addNote } from '../behavior.mjs'

/* Notes that queue at the bottom and leave by themselves. An error stays until it is closed. */
let items = $state.raw([])
let count = 0

export const queue = { get items() { return items } }

export function dismiss(id) {
  items = items.filter((n) => n.id !== id)
}

export function notify(text, options = {}) {
  const note = { id: ++count, text, tone: options.tone, onUndo: options.onUndo }
  items = addNote(items, note)
  if (options.tone !== 'bad') setTimeout(() => dismiss(note.id), options.ms || (options.onUndo ? 8000 : 4000))
  return note.id
}
