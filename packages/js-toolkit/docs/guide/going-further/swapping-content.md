# Swapping content

`swap()` replaces the **content** of an element with new markup and resolves once the framework has caught up: the mutation is applied, the new components are mounted and the old ones are unmounted.

[[toc]]

## The call

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"f45199cf0ca0a525f638b6a32ec92b2480e2d5142845f2772b65ad572bfd2415","data":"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"}
import { swap } from '@studiometa/js-toolkit';

async function load(target: Element) {
  const response = await fetch('/fragment');
  await swap(target, await response.text());
  // Every eager component in the new markup has mounted.
}
```

`swap(target, content, options?)` returns a promise that resolves after [`whenDOMSettled()`](/api/dom/whenDOMSettled.html).

## What survives

By default the element **itself** is never replaced, so the caller's reference, its `id` and any instance on it survive. Only its children change.

`content` is a markup string parsed in the parsing context of the target, so `<tr>`, `<li>` and `<option>` survive. It can also be an `Element` or a `DocumentFragment`, read as the incoming counterpart of the target, whose children become the new content.

## The four modes

```js
import { swap, SWAP_MODES } from '@studiometa/js-toolkit';

await swap(el, html); // 'replace' — the default
await swap(el, html, { mode: SWAP_MODES.PREPEND });
await swap(el, html, { mode: SWAP_MODES.APPEND });
await swap(el, html, { mode: SWAP_MODES.MORPH });
```

| Mode      | Effect                                              |
| --------- | --------------------------------------------------- |
| `replace` | the children are replaced                           |
| `prepend` | the new content goes before the existing children   |
| `append`  | the new content goes after them                     |
| `morph`   | the children are morphed in place, keeping identity |

`prepend` and `append` stay in core because they need the same before-and-after script diff as the other two.

### `morph` keeps identity

Nodes, focus, expandos and instances survive a morph — **but markup that is not sent does not**. Two consequences are morphdom's policy, not `swap()`'s:

- an element the incoming markup does not contain is discarded even from a preserved parent;
- morphdom syncs the `value` of an input from the incoming markup.

Core passes `childrenOnly: true` without `self`, so **attributes are not synced** on the target: `data-component` and `data-mount` are lifecycle declarations of the target, not content.

## `self` — replacing the element itself

```js
await swap(el, html, { mode: 'replace', self: true });
```

This is the axis a caller that matches an element of a response to an element of the page needs: an id-matched section otherwise keeps the classes of the element it replaces.

- With `self`, an `Element` content **is** the replacement rather than a container — the only way its own attributes reach the page. A string or a `DocumentFragment` contributes its first top-level element.
- `replace` puts the replacement in the place of the target, so the target **leaves** the document.
- `morph` morphs the target from the replacement without `childrenOnly`, so the element and its identity survive while its attributes are updated.
- `append` and `prepend` add to the children by definition, so `self` with either is a `swap.self-ignored` warning — as is content that holds no element.

## Scripts

A `<script>` produced by the fragment parser is flagged as already started by the HTML specification and stays inert wherever it is moved. It runs only if it is **recreated**, and a script that was already in the page runs **twice** if it is recreated.

`swap()` owns that rule, once. Script adoption follows whatever ends up in the document, so a replacement carrying a script still runs it exactly once.

## Wrapping the mutation

`wrap` is the whole seam. It receives the single mutation of the swap and decides when it runs:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"c3479fff358da0d86318bc2163a33d820746d7d1fef87b3c5094cc66bb7990d6","data":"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"}
import { swap, viewTransition } from '@studiometa/js-toolkit';

async function load(el: Element, html: string) {
  await swap(el, html, { wrap: (mutate) => viewTransition(mutate) });
}
```

[`domUpdate()`](/api/dom/domUpdate.html) produces that wrapper and nothing else, so an ancestor can claim the lane. Resilience policy stays with `domUpdate()`.

## What is deliberately not in core

- **Attribute syncing in a default `morph`** — see above.
- **Transitions, view transitions, history, `id` matching and response parsing.** All of these are caller policy.

`swap()` is a free function, not a `Base` method. `morphdom` is a real, statically imported dependency, and the subpath layout contains the cost: it is reachable through `swap()` only, so a page that never swaps never downloads it.
