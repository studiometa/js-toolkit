# Services

A service is a shared source of props that components subscribe to. It is **lazy and reference-counted**: the source starts on the first subscriber and stops on the last, so with no subscriber there is no listener, no observer and no frame.

[[toc]]

## The sources

| Service                                                                       | Hook             | Props                                                                        |
| ----------------------------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------- |
| [`useRaf()`](/api/services/useRaf.html)                                       | `ticked`         | `time`, `delta`                                                              |
| [`useScroll(target?)`](/api/services/useScroll.html)                          | `scrolled`       | `x`, `y`, `deltaX/Y`, `maxX/Y`, `progressX/Y`, `directionX/Y`, `isScrolling` |
| [`useResize(target?)`](/api/services/useResize.html)                          | `resized`        | `width`, `height`, `ratio`, `orientation`                                    |
| [`usePointer(target?)`](/api/services/usePointer.html)                        | `moved`          | `event`, `isDown`, `x`, `y`, `deltaX/Y`, `maxX/Y`, `progressX/Y`             |
| [`useDrag(target, options?)`](/api/services/useDrag.html)                     | `dragged`        | `mode`, `x`, `y`, `deltaX/Y`, `originX/Y`, `distanceX/Y`, `finalX/Y`         |
| [`useKey(target?)`](/api/services/useKey.html)                                | `keyed`          | `event`, `triggered`, `isDown`, `isUp`, plus one boolean per named key       |
| [`useInView(target, init?)`](/api/services/useInView.html)                    | `intersected`    | `isInView`, `entry`                                                          |
| [`useMutation(target, init?)`](/api/services/useMutation.html)                | `mutated`        | `records`                                                                    |
| [`useScrollProgress(target, options?)`](/api/services/useScrollProgress.html) | `scrolledInView` | `startX/Y`, `endX/Y`, `currentX/Y`, `progressX/Y`                            |
| [`useBreakpoint()`](/api/services/useBreakpoint.html)                         | —                | `name`                                                                       |
| [`useMediaQuery(query)`](/api/services/useMediaQuery.html)                    | —                | `matches`                                                                    |

`useWindowScroll()` and `useWindowSize()` name the default cases. `usePrefersReducedMotion()` is the named media query.

## Subscribing by hand

Every service has the same two-method surface, so subscribing is one line and the release is what `mounted()` returns:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"923359e6343938fddc006331eae7126521e7108ffddce8c663fc2b41ca35a403","data":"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"}
import { Base, useScroll } from '@studiometa/js-toolkit';

class Header extends Base {
  static config = { name: 'Header' };

  mounted() {
    return useScroll().subscribe(({ directionY, y }) => {
      this.$el.classList.toggle('is-hidden', directionY > 0 && y > 100);
    });
  }
}
```

`subscribe(callback, options?)` returns the unsubscribe function. `props()` reads the current props with no subscription.

### Asking for the first delivery

```js
useScroll().subscribe(callback, { immediate: true });
```

The sources that have a current value honour it; the ones that do not, do nothing. The frame tick has no current value between two frames, the pointer has none before it is seen, and a drag has none outside a gesture. Only the new subscriber is called, and the first props of a run carry no movement.

## Mixins — the declarative form

A mixin binds one subscription per mount cycle, under the one method name the service owns:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"498fa073efd17e4c3d4a63ed1b0e8e72856e5faa7dbfd3e4f07f30a2c354a36c","data":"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="}
import { Base, withScroll } from '@studiometa/js-toolkit';

class Header extends withScroll(Base) {
  static config = { name: 'Header' };

  scrolled({ directionY }) {
    this.$el.classList.toggle('is-hidden', directionY > 0);
  }
}
```

The mixins are `withRaf`, `withScroll`, `withResize`, `withScrollProgress`, `withPointer`, `withDrag`, `withInView`, `withMutation` and `withKey`.

::: tip A mixin never occupies a lifecycle hook
`mounted()` and `unmounted()` belong to the component author. The subscription rides on the framework's own `$mount()`/`$unmount()` pair, so a class that mixes a service in and writes its own `mounted()` **without** `super.mounted()` still subscribes.
:::

The subscription therefore starts once the whole of `mounted()` has run — including an `immediate` first delivery, which reaches a component that is fully set up — and is released before `unmounted()`.

### Scoping a mixin to a ref

```js
import { Base, withResize } from '@studiometa/js-toolkit';

class Panel extends withResize(Base, { target: (instance) => instance.$refs.inner }) {
  static config = { name: 'Panel' };

  resized({ width }) {
    console.log(width);
  }
}
```

A resolver that comes back with `undefined` or `null` reports `service.missing-target` and starts **no** subscription — because a renamed ref arrives here as nothing, and a service with a default target would otherwise observe the wrong thing and look like it worked.

### Suspending a hook

`{ manual: true }` declares the hook without running it. `$services.<hook>` is the switch:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"c421bfd1e7c1ae9cb138030583fb4236dcc8fb93eefa73bb003e00f8c6c5968d","data":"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"}
import { Base, withRaf } from '@studiometa/js-toolkit';

class SliderItem extends withRaf(Base, { manual: true }) {
  static config = { name: 'SliderItem' };

  ticked({ delta }) {
    // declared, not running
  }

  start() {
    this.$services.ticked.start();
  }

  stop() {
    this.$services.ticked.stop();
  }
}
```

### One hook per class, and that is the limit

A mixin binds **one** subscription, under one name, per mount cycle. A component whose subscriptions are one per markup declaration — an attribute-driven set, with its own modifiers and its own threshold, known only when the element is read — has no method to name and no fixed count. It calls `subscribe()` itself and returns the release from `mounted()`. That is the intended path, not a workaround.

`on<Event>` has the same shape: a handler name belongs to the class, while a set of events can be data.

## Two combinators

### `toggle()` — a subscription you can switch

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4f1188eb6a844e1130ff7a6f863ba4035165b9264387bc12e58335d6d8019f18","data":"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"}
import { Base, toggle, useRaf } from '@studiometa/js-toolkit';

class SliderItem extends Base {
  static config = { name: 'SliderItem' };

  #frame = toggle(() => useRaf().subscribe(({ delta }) => this.follow(delta)));

  mounted() {
    // `stop` is bound, so it is a cleanup as it is.
    return this.#frame.stop;
  }

  follow(delta) {}

  onSelected() {
    this.#frame.start();
  }

  onSettled() {
    this.#frame.stop();
  }
}
```

`start()` is idempotent and `stop()` is safe to repeat. It works on a `Signal`, on a bare listener, and outside a component.

### `until()` — a one-shot wait

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b90e9241232e4155c3412309a3074e936bbd544865a57a609c57a88fdd2b4225","data":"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"}
import { until, useScroll } from '@studiometa/js-toolkit';

async function afterScroll() {
  const props = await until(useScroll(), ({ isScrolling }) => !isScrolling);
  console.log(props.y);
}
```

It resolves on the first update that matches, releases the subscription **before** it resolves, and resolves with a copy of the props. It resolves at once when the current props already match.

## The props contract

- **Props are flat, one field per axis, and nothing derivable is a field.** `lastX` is `x - deltaX`; `changedX` is `deltaX !== 0`. The grouped objects of v3 (`last`, `delta`, `max`, `progress`, `direction`, `changed`) are gone.
- **`directionX` and `directionY` are `-1 | 0 | 1`** — one signed value that multiplies.
- **Every field is `readonly`, and the props object belongs to its service.** It is valid for the duration of the call that received it. Use `{ ...props }` to keep one.

## One instance per target and per options

Services are keyed in a `WeakMap` by target **and** by the meaning of their options, so two callers asking for the same thing share one source:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"109a156c43e0ed15891de4e8887b369e35064e89ade01a4f1f66179621f70e1a","data":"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"}
import { useInView } from '@studiometa/js-toolkit';

const el = document.body;

// The same service — the key is read by meaning, not by spelling.
useInView(el, { threshold: 0.5, rootMargin: '0px' });
useInView(el, { rootMargin: '0px', threshold: 0.5 });
```

Nothing groups observers across targets.

## No service owns a loop

The raf service and an active drag inertia subscribe to `scheduler.tick()`. The scroll service coalesces its events into one `read` per frame. The resize service is a `ResizeObserver`. See [The scheduler](/guide/going-further/scheduling-work.html).

## Writing your own

`createService()` is the whole primitive. Give it a `props` reader and a `start` function that returns its teardown:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"1e19dcabd68c7f3f9ae72e14c41b23ba5b90227e7c3f8307d003ebe5deedb70e","data":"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"}
import { createService, perTarget } from '@studiometa/js-toolkit';

interface FocusProps {
  readonly hasFocus: boolean;
}

const useFocus = perTarget((target: Element) =>
  createService<FocusProps>({
    props: () => ({ hasFocus: target.contains(document.activeElement) }),
    start(emit) {
      const onChange = () => emit({ hasFocus: target.contains(document.activeElement) });
      document.addEventListener('focusin', onChange);
      document.addEventListener('focusout', onChange);
      return () => {
        document.removeEventListener('focusin', onChange);
        document.removeEventListener('focusout', onChange);
      };
    },
  }),
);
```

`perTarget()` gives it the one-instance-per-target caching every built-in service has. See [`createService()`](/api/services/createService.html) and [`createServiceMixin()`](/api/services/createServiceMixin.html).
