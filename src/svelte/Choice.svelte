<script>
  import Key from './Key.svelte'
  import { cx } from './util.js'
  let { state, hotkey, class: klass, className, children, ...rest } = $props()
</script>

<button type="button" {...rest} class={cx('ss-btn ss-choice', state && 'ss-' + state, className, klass)}>{#if hotkey}<Key>{hotkey}</Key>{/if}<span>{@render children?.()}</span>{#if state && state !== 'picked'}<span class="ss-sr">{state === 'right' ? ', right' : ', wrong'}</span>{/if}</button>
