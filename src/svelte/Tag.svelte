<script>
  import Icon from './Icon.svelte'
  import { cx, TONE_ICON } from './util.js'
  let { tone, icon, children } = $props()
</script>

<span class={cx('ss-tag', tone && 'ss-' + tone)}>{#if tone}<Icon name={icon || TONE_ICON[tone]} size={13} />{/if}{@render children?.()}</span>
