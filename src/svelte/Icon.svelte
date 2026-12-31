<script>
  import icons from './icons.js'
  let { name, size, label } = $props()
</script>

<svg class="ss-icon" width={size || 18} height={size || 18} viewBox="0 0 24 24" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}><path d={icons[name]}></path></svg>
