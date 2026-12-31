<script>
  import Chart from './Chart.svelte'
  let props = $props()
</script>

<Chart {...props} bars={false} />
