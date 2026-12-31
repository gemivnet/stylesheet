<script>
  import Icon from './Icon.svelte'
  let { on = $bindable(), onChange, children } = $props()
</script>

<button type="button" class="ss-chip" aria-pressed={!!on} onclick={() => { const next = !on; on = next; onChange?.(next) }}>{#if on}<Icon name="check" size={14} />{/if}{@render children?.()}</button>
