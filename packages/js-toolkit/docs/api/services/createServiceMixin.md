# createServiceMixin

```ts
createServiceMixin<Instance, Target, Options extends object = object>(
  definition: ServiceMixinDefinition<Target, Options>,
): ServiceMixin<Instance, Target, Options>
```

Builds the mixin-and-decorator pair over a service. Every built-in `with*` is one of these.

## The definition

```ts
interface ServiceMixinDefinition<Target, Options> {
  hook: string;
  target: (instance: Base) => Target;
  defaultImmediate?: boolean;
  use: (target: Target, options: Options) => Service<unknown, unknown>;
  handleResult?: (instance: Base, result: unknown) => void;
}
```

| Field              | Does                                                                      |
| ------------------ | ------------------------------------------------------------------------- |
| `hook`             | the one method name the service owns                                      |
| `target`           | the default target resolver                                               |
| `defaultImmediate` | whether the first delivery is asked for unless the caller says otherwise  |
| `use`              | calls the service factory                                                 |
| `handleResult`     | does something with what the hook returned — `withRaf` schedules a render |

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5b60dd7abaa4f2919f4b11539750979201f1f64228805ba46caab19658f2bf74","data":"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"}
import { createService, createServiceMixin, perTarget } from '@studiometa/js-toolkit';

interface FocusProps {
  readonly hasFocus: boolean;
}
const useFocus = perTarget((target: Element) =>
  createService<FocusProps>({
    props: () => ({ hasFocus: target.contains(document.activeElement) }),
    start: () => () => {},
  }),
);
// ---cut---
interface FocusHook {
  focused?(props: FocusProps): void;
}

export const withFocus = createServiceMixin<FocusHook, Element>({
  hook: 'focused',
  target: (instance) => instance.$el,
  use: (target) => useFocus(target),
});
```

```js
class Field extends withFocus(Base) {
  focused({ hasFocus }) {}
}
```

## `use` receives the service's options only

`target`, `manual` and `immediate` are removed before `use` is called and they are absent from its `Options` type — which is why `use: (target, options) => useDrag(target, options)` is correct and needs no filtering.

## Override `$mount()`, not `mounted()`

`createServiceMixin()` overrides `$mount()` and `$unmount()`, which is what lets a component write its own `mounted()` without `super.mounted()` and still subscribe.

**The rule is about what a mixin overrides, not who wrote it.** A userland mixin that puts its work in `mounted()` needs its subclasses to call `super.mounted()`. The way not to need that is to override `$mount()` — or to use this function, which already does.

## What it gives the class

- the hook, bound for each mount cycle;
- `$services.<hook>` as a [`Toggle`](./toggle.html), typed through `ServiceHandles<'<hook>'>`;
- the two call forms, mixin and class decorator;
- the `service.missing-target` check on a caller-supplied resolver.

## One hook per class

A mixin names one hook and binds one subscription per cycle. That is its limit, and a component with a dynamic set of subscriptions calls `subscribe()` itself. See [Mixins](./mixins.html).
