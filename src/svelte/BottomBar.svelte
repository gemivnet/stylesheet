<script>
  import Links from './Links.svelte'
  let { nav } = $props()
</script>

<nav class="ss-bottombar" aria-label="Main"><Links {nav} icons /></nav>
