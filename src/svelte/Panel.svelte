<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  let { title, count, actions, folds, defaultOpen, children } = $props()
</script>

{#snippet heading()}{#if title}<h2 class="ss-panel-title"><Slot x={title} />{#if count != null}<span class="ss-count">{count}</span>{/if}</h2>{/if}{/snippet}

<section class="ss-panel">{#if folds}<details open={defaultOpen}><summary><Icon name="chevR" size={16} />{@render heading()}</summary>{@render children?.()}</details>{:else}{#if title || actions}<div class="ss-panel-head">{@render heading()}{#if actions}<div class="ss-row"><Slot x={actions} /></div>{/if}</div>{/if}{@render children?.()}{/if}</section>
