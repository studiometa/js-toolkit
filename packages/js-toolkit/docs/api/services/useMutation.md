# useMutation

```ts
useMutation(target: Node, init?: MutationObserverInit): Service<MutationProps>
```

A general `MutationObserver` as a service, for "tell me when anything under this node changes".

## Props

```ts
interface MutationProps {
  readonly records: readonly MutationRecord[];
}
```

The default observation is `{ childList: true, subtree: true }`.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2877deb299305fa77c5a3e603225b1829c582dc824b9ee8284def183948ea209","data":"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"}
import { Base, useMutation } from '@studiometa/js-toolkit';

class Counter extends Base {
  static config = { name: 'Counter', refs: ['list'] };

  mounted() {
    return useMutation(this.$el, { childList: true }).subscribe(({ records }) => {
      this.$el.dataset.count = String(this.$el.children.length);
    });
  }
}
```

## Reach for something narrower first

| Want                                         | Use                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------- |
| one attribute of one element                 | [`watchAttributes()`](/api/dom/watchAttributes.html)                 |
| a whole namespace of attributes              | [`watchAttributeNamespace()`](/api/dom/watchAttributeNamespace.html) |
| what the framework already reconciles        | the registry — it is already watching                                |
| a subtree, character data, or a foreign node | **this**                                                             |

## It keeps nothing after the delivery

`props()` is **empty between deliveries**, so `{ immediate: true }` waits for a real batch rather than inventing one. That is the honest answer for a service whose value _is_ a batch.

## Platform timing, not framework order

This service delivers on the **platform's** timing. A subscriber that needs the framework's order awaits `whenDOMSettled()` in its callback:

```js
useMutation(el).subscribe(async () => {
  await whenDOMSettled();
  // the new components have mounted
});
```

## Keying

Its key is a **canonical init**, through `resolveInit()`, which keeps the DOM contract rather than sorting the object blindly. See [`perTarget()`](./perTarget.html).

## Mixin

```js
class Counter extends withMutation(Base, { childList: true }) {
  mutated({ records }) {}
}
```
