<script>
  let { label, value, max, text, children } = $props()
  let v = $derived(Math.max(0, Math.min(100, ((value || 0) / (max || 100)) * 100)))
</script>

<div class="ss-ring" role="img" aria-label={label + ': ' + text} style={'--value:' + v}><div aria-hidden="true"><strong>{text}</strong>{@render children?.()}</div></div>
