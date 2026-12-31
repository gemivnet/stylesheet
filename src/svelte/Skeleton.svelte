<script>
  import { px } from './util.js'
  let { width, height } = $props()
  let style = $derived([['width', width], ['height', height]].filter(([, v]) => v != null && v !== '').map(([k, v]) => k + ':' + px(v)).join(';'))
</script>

<span class="ss-skeleton" aria-hidden="true" style={style || undefined}></span>
