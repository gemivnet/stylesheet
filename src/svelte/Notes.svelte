<script>
  import Icon from './Icon.svelte'
  import { dismiss, queue } from './notes.svelte.js'
  import { TONE_ICON } from './util.js'
</script>

<div class="ss-notes">{#each queue.items as n (n.id)}<div class="ss-note" role={n.tone === 'bad' ? 'alert' : 'status'}>{#if n.tone}<Icon name={TONE_ICON[n.tone]} />{/if}<span>{n.text}</span>{#if n.onUndo}<button type="button" onclick={() => { dismiss(n.id); n.onUndo() }}>Undo</button>{/if}{#if n.tone === 'bad'}<button type="button" onclick={() => dismiss(n.id)}>Close</button>{/if}</div>{/each}</div>
