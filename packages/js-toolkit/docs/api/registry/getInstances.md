# getInstances

```ts
getInstances<T extends Base = Base>(name: string, root?: ParentNode): T[]
getInstances<T extends Base = Base>(el: Element): T[]
```

**Every instance that exists** for a component name, mounted or not, in DOM order — or every instance on one element, in mount order.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"17533aa28b62960bc493eaafea03a43bdf66c570112a3069ee90589c87749384","data":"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"}
import { getInstances } from '@studiometa/js-toolkit';

const section = document.querySelector('section')!;

getInstances('Dialog'); // every Dialog in the document
getInstances('Dialog', section); // every Dialog built in a region
getInstances(section); // everything on one element
```

Reach for it when the result is **counted or inspected**. When it is going to be _used_, prefer [`getMountedInstances()`](./getMountedInstances.html) — every instance in that list has run `mounted()` and has not yet run `unmounted()`.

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

## Where the instances live

An element publishes its instances under `Symbol.for('@studiometa/js-toolkit/instances')`. That map is **not public API**; these four lookups are, and between them they express every read it answers. In a console:

```js
$0[Symbol.for('@studiometa/js-toolkit/instances')];
```

The element overload exists rather than a second export because both forms answer "which instances are there" and the argument picks the scope — and it keeps the map read in one place, which matters more now that the key is a symbol and no longer spellable as `el.__base__`.
