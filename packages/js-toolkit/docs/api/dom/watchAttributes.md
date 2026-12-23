# watchAttributes

```ts
watchAttributes(el: Element, callback: (change: AttributeChange) => void): () => void
```

Observes **every** attribute of one element, through a second, unfiltered observer.

```ts
interface AttributeChange {
  name: string;
  value: string | null;
  previousValue: string | null;
}
```

[[toc]]

## Why it exists

`attributeFilter` takes exact names and the DOM has no wildcard, so the engine cannot see an attribute the framework cannot name. This is the opt-in, and **the page pays for the elements that ask**.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"eb12d563a326294262b975b87672a340ff69d8d56c868e6d9a4a3c88e199c317","data":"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="}
import { Base, watchAttributes } from '@studiometa/js-toolkit';

class Bindings extends Base {
  static config = { name: 'Bindings' };

  mounted() {
    return watchAttributes(this.$el, ({ name, value, previousValue }) => {
      if (!name.startsWith('data-my-')) return;
      // …
    });
  }
}
```

**The caller owns it.** The helper returns one idempotent cleanup and knows nothing about `Base`: a component calls it from `mounted()` and returns the cleanup.

## The contract

- **The records join the shared queue.** They are drained wherever the engine drains its own, [`whenDOMSettled()`](./whenDOMSettled.html) included, and they are reported from the same background task — as the last step of the batch.
- **A callback runs after the framework work of the batch.** So a component that stops its watcher during the same batch in which its own declaration is withdrawn hears nothing about the attribute change.
- **Changes are coalesced**, with the rule of [`option<Name>Changed()`](/api/methods-hooks-options.html): several writes in one batch give one change, from the value before the first write to the value at the end, and a write that ends where it started is not a change.
- **The payload covers the element's whole attribute set**, framework names included, with raw strings and `null` for an absent attribute. **A caller narrows by prefix.**
- A failing callback is reported as `callback.attribute-watcher-failed`, so one watcher cannot stop another.

## What to reach for instead

| Want                                         | Use                                                           |
| -------------------------------------------- | ------------------------------------------------------------- |
| a declared option                            | [`option<Name>Changed()`](/api/methods-hooks-options.html)    |
| a whole namespace, with keyed bindings       | [`watchAttributeNamespace()`](./watchAttributeNamespace.html) |
| a subtree, character data, or a foreign node | [`useMutation()`](/api/services/useMutation.html)             |

A declared option is already in the one page-wide filter, and costs no second observer.
