# subscribeContext

```ts
subscribeContext<T>(el: Element, key: ContextKey<T>, onProvide: ContextCallback<T>): () => void
```

The subscription behaviour of the WICG context protocol: **every** answer, as providers come and go.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"c833b329ddfab5ed5f5f1593fcdea91afed13ec7388c41390a282c60916fd6ec","data":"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="}
import { Base, createContext, subscribeContext } from '@studiometa/js-toolkit';

interface GroupApi {
  join(peer: Base): () => void;
}
const DisclosureGroupContext = createContext<GroupApi>('disclosure-group');
// ---cut---
class Disclosure extends Base {
  static config = { name: 'Disclosure' };

  group?: GroupApi;

  mounted() {
    return subscribeContext(this.$el, DisclosureGroupContext, (group) => {
      this.group = group;
      const leave = group.join(this);

      // The teardown for *this* value.
      return () => {
        leave();
        this.group = undefined;
      };
    });
  }
}
```

**Parameters**

- `onProvide` — **required**. It runs synchronously for each answer and receives the value and the same unsubscribe function the helper returns.

**Return value**

- the unsubscribe function. Call it from `mounted()`'s return value to get an unmount-scoped lifetime.

## A new answer replaces; it never accumulates

The callback can return a teardown for the value it received. That teardown runs:

- before the next **different** value;
- on unsubscribe.

**An identical value is not an answer**, so nothing runs and nothing is torn down.

That is what lets a member move between groups correctly: `join()` returns its own `leave`, the teardown calls it, and a member that moves to a nearer group leaves the old one first.

## When it fires

**The trigger is the mount announcement**, not a broadcast from the provider, and it runs after `mounted()`.

The optional `context-subscription` module keeps **one** listener on the document, attached on the first subscription and never at import time.

Two `contains()` calls bound the cost per mount: the new provider must contain the consumer, and it must sit inside the provider that answers it now. **A mount that changes nothing checks nothing.**

## What it holds

**The registry holds nothing.** A subscription is anchored on its consumer element through a `WeakMap`, and the iterable index holds `WeakRef`s that the sweep prunes.

Callback and teardown failures are isolated — `callback.context-subscription-failed` and `callback.context-teardown-failed` — so one consumer cannot stop the shared sweep.

`context.ts` and the `Base` graph import **none** of this optional state, so a page that never subscribes pays for none of it.
