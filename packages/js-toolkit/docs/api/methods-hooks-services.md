# Services hooks

A service mixin binds one subscription per mount cycle, under the **one method name the service owns**. There is no `hook` option.

| Mixin                | Hook             | Props type            |
| -------------------- | ---------------- | --------------------- |
| `withRaf`            | `ticked`         | `RafProps`            |
| `withScroll`         | `scrolled`       | `ScrollProps`         |
| `withResize`         | `resized`        | `ResizeProps`         |
| `withPointer`        | `moved`          | `PointerProps`        |
| `withDrag`           | `dragged`        | `DragProps`           |
| `withKey`            | `keyed`          | `KeyProps`            |
| `withInView`         | `intersected`    | `InViewProps`         |
| `withMutation`       | `mutated`        | `MutationProps`       |
| `withScrollProgress` | `scrolledInView` | `ScrollProgressProps` |

[[toc]]

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b50668dc21360668abae5720fc2ebcb872a893eee9a87537541b244f1a691a85","data":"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"}
import { Base, withScroll } from '@studiometa/js-toolkit';

class Header extends withScroll(Base) {
  static config = { name: 'Header' };

  scrolled({ y, directionY, isScrolling }) {
    this.$el.classList.toggle('is-hidden', directionY > 0 && y > 100);
  }
}
```

Mixins stack, and their `$services` keys accumulate:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"a64000f8502f6cbaf7aefa33a42cf4e7b1a204fc7e85ce0d9ee3b9de91d4b76b","data":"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"}
import { Base, withRaf, withResize } from '@studiometa/js-toolkit';

class Parallax extends withRaf(withResize(Base)) {
  static config = { name: 'Parallax' };

  #height = 0;

  resized({ height }) {
    this.#height = height;
  }

  ticked({ delta }) {
    // …
  }
}
```

## A mixin never occupies a lifecycle hook

`mounted()` and `unmounted()` belong to the component author, so **nothing has to be chained**. A class that mixes a service in and writes its own `mounted()` without `super.mounted()` still subscribes: the framework's own `$mount()`/`$unmount()` pair carries the subscription.

The consequences are worth knowing:

- The subscription starts **once the whole of `mounted()` has run** — including an `immediate` first delivery, which therefore reaches a component that is fully set up.
- It is released **before `unmounted()`**, exactly where the mount cleanup used to release it.
- `$unmount()` releases unconditionally, so a manual subscription started outside a mount cycle is released too.

::: tip A userland mixin still chains
The rule is about what the mixin **overrides**, not about who wrote it. A mixin that puts its work in `mounted()` needs its subclasses to call `super.mounted()` — and the way not to need that is to override `$mount()`.
:::

## Mixin options

```ts
interface ServiceMixinOptions<Target, Host = Base> {
  target?: (instance: Host) => Target;
  manual?: boolean;
  immediate?: boolean;
}
```

**The options of a mixin are not the options of the service.** `target`, `manual` and `immediate` describe the subscription. They are removed before the underlying `use*()` call and they are absent from its options type.

A service's own options are passed in the same object and forwarded:

```js
class Slide extends withDrag(Base, { axis: 'x', inertia: false, immediate: true }) {}
```

### `target`

```js
withResize(Base, { target: (instance) => instance.$refs.inner });
```

A resolver that comes back with `undefined` or `null` reports `service.missing-target` and starts **no** subscription — because a renamed ref arrives here as nothing, and a service with a default target would otherwise observe the wrong thing and look like it worked.

A service whose **own** default target is nothing, like `withRaf`, is untouched.

::: warning The resolver is typed against the host as declared
A mixin is applied while the extends clause of its class is still being evaluated, so `withDrag(Base, …)` types its resolver against `Base`. A component reaching further names the shape it needs — `(instance as Base & { readonly target: HTMLElement }).target` — which is an assertion rather than a check. That is why core checks the result at runtime.
:::

### `manual`

Declares the hook without running it. `$services.<hook>` is the switch:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3c9539c5761bd3c284afb45c1df5c18b6d7e9495e0b4e7f0895157c2fe86c714","data":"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"}
import { Base, withRaf } from '@studiometa/js-toolkit';

class SliderItem extends withRaf(Base, { manual: true }) {
  static config = { name: 'SliderItem' };

  ticked({ delta }) {}

  onSelected() {
    this.$services.ticked.start();
  }

  onSettled() {
    this.$services.ticked.stop();
  }
}
```

`$services` is declared in the type as `ServiceHandles<'ticked'>`, so the key completes and a wrong name is a type error. Each handle is a [`Toggle`](/api/services/toggle.html).

### `immediate`

Asks for the first delivery at subscribe time. The sources with a current value honour it; the ones without do nothing. `withInView` defaults it to `true`.

## `ticked` can return a render function

`withRaf` is the one hook whose return value is used: return a function and it runs in the `write` phase of the same frame.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"cf6428e4d4514093d0c29b070db03d6d793b3cd76a97c550e73803551739fc96","data":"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"}
import { Base, withRaf } from '@studiometa/js-toolkit';

class Follower extends withRaf(Base) {
  static config = { name: 'Follower' };

  ticked({ delta }) {
    const x = this.measure(delta);
    return () => {
      this.$el.style.transform = `translateX(${x}px)`;
    };
  }

  measure(delta) {
    return delta;
  }
}
```

The raf service collects the render functions of its callbacks and cancels a render whose subscriber left between the two phases.

## One hook per class, and that is the limit

A mixin binds one subscription, under one name, for each mount cycle. A component whose subscriptions are **one per markup declaration** — one per attribute, with its own modifiers and its own threshold, known only when the element is read — has no method to name and no fixed count. It calls `subscribe()` itself:

```js
mounted() {
  return useScroll(this.$refs.panel).subscribe((props) => {});
}
```

`on<Event>` has the same shape: a handler name belongs to the class, while a set of events can be data. Neither limit is about a build step — `withRaf(Base)` is an ordinary call, and the name is fixed by how the class is written.

## Failures

A subscriber that throws is skipped and reported as `callback.service-failed`. Core dispatches the diagnostic first and calls `reportError()` only when no listener cancelled the event.
