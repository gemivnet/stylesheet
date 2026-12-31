<script>
  let { label, value, max, behind, text } = $props()
  let top = $derived(max || 100)
  let now = $derived(Math.max(0, Math.min(top, value || 0)))
  const width = (v, of) => 'width:' + Math.max(0, Math.min(100, (v / of) * 100)) + '%'
</script>

<div class="ss-progress" role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax={top} aria-valuenow={now} aria-valuetext={text}>{#if behind != null}<div class="ss-progress-behind" style={width(behind, top)}></div>{/if}<div style={width(now, top)}></div></div>
