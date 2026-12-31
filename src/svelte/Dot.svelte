<script>
  import { cx } from './util.js'
  let { tone, label } = $props()
</script>

<span class={cx('ss-dot', tone && 'ss-' + tone)} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}></span>
