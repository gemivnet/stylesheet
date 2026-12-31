<script>
  import Icon from './Icon.svelte'
  import { dismiss, queue } from './notes.svelte.js'
  import { liftNotes, TONE_ICON } from './util.js'
  let home = $state()
  let el = $state()
  $effect(() => { liftNotes(el, home, queue.items.at(-1)?.id ?? 0) })
  $effect(() => { const mine = el; return () => mine?.remove() }) // it may be inside an open dialog
</script>

<div bind:this={home}><div class="ss-notes" bind:this={el}>{#each queue.items as n (n.id)}<div class="ss-note" role={n.tone === 'bad' ? 'alert' : 'status'}>{#if n.tone}<Icon name={TONE_ICON[n.tone]} />{/if}<span>{n.text}</span>{#if n.onUndo}<button type="button" onclick={() => { dismiss(n.id); n.onUndo() }}>Undo</button>{/if}{#if n.tone === 'bad'}<button type="button" onclick={() => dismiss(n.id)}>Close</button>{/if}</div>{/each}</div></div>
