<script>
  let { text, children } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
</script>

<span class="ss-tooltip" aria-describedby={id}>{@render children?.()}<span role="tooltip" {id}>{text}</span></span>
