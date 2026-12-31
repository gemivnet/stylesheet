<script>
  let { label, value, max, mark, text } = $props()
  let v = $derived(Math.max(0, value || 0))
  let top = $derived(Math.max(max, v, 1e-9))
  let fill = $derived((Math.min(v, max) / top) * 100)
  let over = $derived(v > max ? ((v - max) / top) * 100 : 0)
</script>

<div class="ss-meter" role="meter" aria-label={label} aria-valuemin="0" aria-valuemax={max} aria-valuenow={Math.min(v, max)} aria-valuetext={text}><div class="ss-meter-track">{#if fill > 0}<div class="ss-meter-fill" style={'width:' + fill + '%'}></div>{/if}{#if over > 0}<div class="ss-meter-over" style={'width:calc(' + over + '% - 2px)'}></div>{/if}</div>{#if mark != null}<div class="ss-meter-mark" style={'left:' + Math.min(100, (mark / top) * 100) + '%'}></div>{/if}</div>
