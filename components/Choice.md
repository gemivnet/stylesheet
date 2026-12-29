# Choice

An answer to pick: a quiz, a setup question, any list where one press decides.

**You provide:** the words, `state` (`picked`, `right` or `wrong`), `hotkey` for its number key, `onClick`.

Right and wrong carry a tick or a cross, because green and red are hard to tell apart for some people. Disable the others once one is picked; a disabled Choice stays readable. For switching a view use Segmented, for a form use Field.

```html
<button class="ss-btn ss-choice"><kbd class="ss-key" aria-hidden="true">1</kbd><span>house</span></button>
<button class="ss-btn ss-choice ss-right" disabled><span>garden</span><span class="ss-sr">, right</span></button>
<button class="ss-btn ss-choice ss-wrong" disabled><span>street</span><span class="ss-sr">, wrong</span></button>
```
