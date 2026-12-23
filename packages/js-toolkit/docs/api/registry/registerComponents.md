# registerComponents

```ts
registerComponents(...classes: BaseConstructor[]): Promise<void>
```

[`registerComponent()`](./registerComponent.html) for several classes, in order. The document is scanned once for the whole call, after every class and its family are registered, in the background lane: the call returns before any element is reconciled, and the promise it returns resolves when they are. See [`registerComponent()`](./registerComponent.html#the-page-is-reconciled-after-the-call-returns).

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"c8577c8441403d73c9e5bad62aad5d584c0063749230e4add09379f333fe62bb","data":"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"}
import { Base, registerComponents } from '@studiometa/js-toolkit';

class Accordion extends Base {
  static config = { name: 'Accordion' };
}
class Slider extends Base {
  static config = { name: 'Slider' };
}
class TodoList extends Base {
  static config = { name: 'TodoList' };
}

registerComponents(Accordion, Slider, TodoList);
```

This is the whole bootstrap of a page. There is no `createApp()` and no root component: each of these registers its own declared family, and every registered name auto-mounts through the single MutationObserver.

**Parameters**

- `...classes` — classes extending `Base`.

**Return value**

- `Promise<void>`, which resolves when the work this call started has ended: the query of the document, the reconciliation of each element found and the eager mounts of every class and family member it registered. It never rejects, and it does not wait for conditional strategies. See [what the returned promise waits for](./registerComponent.html#what-the-returned-promise-waits-for).

The bootstrap above does not wait for it. Await it when code that follows needs the instances; mark it `void` for `no-floating-promises`:

```js
import { getInstances, registerComponents } from '@studiometa/js-toolkit';

await registerComponents(Accordion, Slider);
getInstances('Slider'); // every eager Slider of the page, mounted

void registerComponents(TodoList); // fire-and-forget
```

Order matters only for collisions: the first registration of a name wins and the second gives a `registry.conflict` warning.
