<script>
  import Links from './Links.svelte'
  let { nav, onSelect } = $props()
</script>

<nav class="ss-bottombar" aria-label="Main"><Links {nav} {onSelect} icons /></nav>
