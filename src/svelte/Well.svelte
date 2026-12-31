<script>
  import { cx } from './util.js'
  let { class: klass, className, children } = $props()
</script>

<div class={cx('ss-well', className, klass)}>{@render children?.()}</div>
