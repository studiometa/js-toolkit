# viewTransition

```ts
viewTransition(update: () => void | Promise<void>): Promise<void>
```

Runs a DOM update inside a native view transition, with a progressive-enhancement contract: where the platform has no `startViewTransition`, the update simply runs.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"e16da0d78ec62db5b5072a89f783c7c38d9b68b241b41bfd6faf1ccdd5c8f8c0","data":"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"}
import { viewTransition } from '@studiometa/js-toolkit';

async function replace(el: Element, html: string) {
  await viewTransition(() => {
    el.innerHTML = html;
  });
}
```

## Batching

**Updates queued in the same flush batch into one `startViewTransition()` call**, so a backdrop and a panel animate as one transition rather than two fighting each other.

Each later batch is appended to **one promise tail**, so several flushes during one running transition stay serialized instead of interleaving.

The scheduler flushes the pending `write` tasks **before the snapshot**, so a pending write is part of the "before" state rather than landing mid-transition. Writes scheduled _inside_ the update callback run within the transition.

## It is standalone

`Base` has no view-transition method and no import of one. The helper is a free function, and the whole view-transition graph stays out of the `Base` module graph — a page that never calls it never downloads it.

## Composing it

It is a `DomUpdateRunner`, so an ancestor can claim a [negotiated update](/api/dom/domUpdate.html) with it:

```js
this.$on(EVENTS.dom.update, ({ detail }) => detail.wrap(viewTransition));
```

and it is a `SwapWrap`, so a [`swap()`](/api/dom/swap.html) can play as one transition:

```js
await swap(el, html, { wrap: (mutate) => viewTransition(mutate) });
```

Neither is the default. **The ancestor chooses the lane, because it knows whether the region animates.**

## `exit`, `layout` and `layoutId`

They are not an animation engine's job. Native view transitions solve them, which is why this is in core while `tween` and `animate` are not shipped at all.

`@studiometa/ui` keeps a declarative `ViewTransition` component, rebuilt on this helper.
