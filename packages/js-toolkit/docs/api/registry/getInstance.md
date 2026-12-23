# getInstance

```ts
getInstance<T extends Base = Base>(el: Element | null, name: string): T | undefined
```

The instance of `name` on `el`, mounted or not.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"2495f0f47a2731c66ce29b2a7d7468cef045c0d6478d7266f775d046011c12a7","data":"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"}
import { Base, getInstance } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  close() {}
}
// ---cut---
// `el` may be null — a querySelector() result passes straight through.
const dialog = getInstance<Dialog>(document.querySelector('[data-component="Dialog"]'), 'Dialog');

if (dialog?.$isMounted) dialog.close();
```

**Parameters**

- `el` (`Element | null`) — the element to read.
- `name` (`string`) — the component name.

**Return value**

- `T | undefined`.

## Why it is a function of its own

One map read and no scan. The caller already holds the element and the name, so there is nothing left to search — which is what makes it different from a filter over [`getInstances()`](./getInstances.html).

It is also the answer to "is this element's instance there yet", which every plural form loses by returning a list.

## Why `el` accepts `null` but the return is not

`el` accepts `null` so a `querySelector()` result can be passed straight through. The two ways of having no instance — no element, and an element without one — are the same answer to the caller, and `undefined` says it for both. Narrowing the parameter to `Element` would buy nothing back: the body reads an optional map either way, so the only thing a stricter type produces is a `!` at every call site asserting something the function never needed.

The **return** stays `T | undefined`, and that asymmetry is deliberate. An absent element is a fact the caller may reasonably not know; an absent instance is a fact the caller must handle.

## There is no `getMountedInstance`

The result is one object, so a caller who needs the live one reads `.$isMounted` on it. A second export would only hide that check behind an `undefined` that means two things.

## Detached elements

This form reads the element's instance map directly and never consults the DOM, so it answers for a detached element as readily as for a connected one.
