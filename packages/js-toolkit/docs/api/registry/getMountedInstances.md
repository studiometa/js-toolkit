# getMountedInstances

```ts
getMountedInstances<T extends Base = Base>(name: string, root?: ParentNode): T[]
getMountedInstances<T extends Base = Base>(el: Element): T[]
```

**The live instances** of a component name, in DOM order — or the live ones on one element, in mount order.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"70058611474466f7c4e38ed89db2bc00b7222db0091568fc3506348be0db2633","data":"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="}
import { getMountedInstances } from '@studiometa/js-toolkit';

// This is the safe list to call a method on.
getMountedInstances('Dialog').forEach((dialog) => dialog.$unmount());
```

**This is the safe list to call a method on**: every instance in it has run `mounted()` and has not yet run `unmounted()`. Prefer it over [`getInstances()`](./getInstances.html) whenever the result is going to be _used_ rather than counted or inspected.

## The two overloads

```ts
(name: string, root?: ParentNode): T[]
(el: Element): T[]
```

- **The name form** searches the descendants of `root`, which defaults to the document. `root` is a `ParentNode` and the call is `querySelectorAll`, so it never matches `root` itself.
- **The element form** reads the element's instance map directly and never consults the DOM, so it answers for a **detached** element as readily as for a connected one. The name form cannot: `document.querySelectorAll()` does not see a detached element. Pass the detached root as `root` when a name lookup has to reach inside it.

## How the narrowing works

`selectorFor(name)` over-matches on purpose — it lists the responsive spellings of `data-component` too — and **the instance-map read is what removes an inactive declaration**, because a breakpoint-withdrawn component is destroyed _and_ deleted from the map.

A matching element with no instance is skipped, and that is the whole narrowing. There is no mount filter, because it never did that work.

## There is no `getMountedInstance`

The singular [`getInstance()`](./getInstance.html) returns one object, so a caller who needs the live one reads `.$isMounted` on it. A second export would only hide that check behind an `undefined` that means two things — no element, no instance, or an instance that is not mounted.
