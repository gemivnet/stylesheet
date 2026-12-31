<script>
  import Icon from './Icon.svelte'
  import { TONE_ICON } from './util.js'
  let { tone, onUndo, children } = $props()
</script>

<div class="ss-note" role={tone === 'bad' ? 'alert' : 'status'}>{#if tone}<Icon name={TONE_ICON[tone]} />{/if}<span>{@render children?.()}</span>{#if onUndo}<button type="button" onclick={onUndo}>Undo</button>{/if}</div>
