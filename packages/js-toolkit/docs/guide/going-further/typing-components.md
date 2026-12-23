# TypeScript

`Base` takes an optional props type. It types `$refs` and `$options`, and it checks the event names and payloads of `$emit()`.

[[toc]]

## The props type

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"b6da5331dea909e6f6a8cec05fb8b4369448e06ea5eec942a7803cc67b0135ff","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base<{
  $el: HTMLDivElement;
  $refs: {
    next: HTMLButtonElement;
    items: HTMLElement[];
  };
  $options: {
    speed: number;
    loop: boolean;
  };
  $emits: {
    goto: { index: number };
    stop: void;
  };
}> {
  static config = {
    name: 'Slider',
    refs: ['next', 'items[]'],
    options: {
      speed: { type: Number, default: 1 },
      loop: { type: Boolean, default: true },
    },
  };

  mounted() {
    this.$refs.next.disabled = true;
    this.$refs.items[0];
    this.$options.speed;
    this.$emit('goto', { index: 1 });
    this.$emit('stop');
  }
}
```

Four keys, all optional:

| Key        | Types                                                     |
| ---------- | --------------------------------------------------------- |
| `$el`      | the root element                                          |
| `$refs`    | each declared ref — an array for a list ref               |
| `$options` | each declared option                                      |
| `$emits`   | each event name to its payload object, or `void` for none |

`$emits` replaces the runtime `config.emits` of v3. **Nothing of it stays in the bundle.**

## Extending a component

A component can take a props parameter of its own. This is how one component extends another:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"9358b40c4cd1b4376b370eae5f20c8d9814239963ddd8c49887c36fe26ebc010","data":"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="}
import { Base, type BaseConfig, type BaseProps } from '@studiometa/js-toolkit';

interface ActionProps extends BaseProps {
  $options: { target: string };
}

class Action<T extends BaseProps = BaseProps> extends Base<ActionProps & T> {
  // Annotated, so a subclass is free to declare a different config.
  static config: BaseConfig = {
    name: 'Action',
    options: { target: String },
  };

  mounted() {
    this.$options.target; // string
  }
}

class SafeAction extends Action<{ $options: { confirm: boolean } }> {
  static config = {
    name: 'SafeAction',
    options: { confirm: Boolean },
  };

  mounted() {
    this.$options.target; // still string
    this.$options.confirm; // boolean
  }
}
```

Each prop is read as an intersection with its default, such as `T['$options'] & Record<string, unknown>`.

::: warning The price of the intersection
An option or a ref a component does **not** declare reads as `unknown`, or as `HTMLElement | HTMLElement[]`, rather than as an error. Declared props keep their exact types. This is the cost of making extension work, and it was chosen deliberately over a conditional type.
:::

`$options` is read through the same intersection and then mapped to `Readonly<…>`, which has one price of its own: a mapped type over a props parameter is deferred, so inside a class **generic in its props** a declared option is a usable value of its declared type rather than a type identical to it. Reading it, passing it and annotating it all work; asserting its identity, or assigning one option to a variable inferred from another, needs an annotation.

`src/props.spec.ts` holds the assertions, and `npm run lint:types` enforces them.

## Handler payloads

A method named by convention is **not typed by convention** — the name is resolved at runtime. Annotate the payload:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"954002eef554ab13095d2b2966f99b600a006c3ebcec15f566691bec202b83ce","data":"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="}
import { Base, type DelegatedEvent, type GlobalEvent, type RefEvent } from '@studiometa/js-toolkit';

class Child extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'Child' };
}
// ---cut---
class Parent extends Base {
  static config = { name: 'Parent', components: { Child }, refs: ['dots[]'] };

  onChildOpen({ target, payload }: DelegatedEvent<Child, 'open'>) {}

  onDotsClick({ target, index }: RefEvent<HTMLButtonElement>) {}

  onWindowResize({ event, target }: GlobalEvent<UIEvent>) {}
}
```

The [`@on` decorator](/api/decorators/on.html) does not remove the annotation — it **checks** it. The decorator derives the payload type its target implies and the method signature has to match, so a wrong annotation is a type error rather than a silent mismatch:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"2946fbb539823020358fdbbd7eb4a079c17d5b9c1c2e1bf258759d3bb6cbcc45","data":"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"}
import { Base, component, on, type DelegatedEvent } from '@studiometa/js-toolkit';

class Child extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'Child' };
}
// ---cut---
@component({ name: 'Parent', components: { Child } })
class Parent extends Base {
  @on(Child, 'open')
  onOpen({ payload }: DelegatedEvent<Child, 'open'>) {
    payload.height; // number
  }
}
```

A decorator cannot infer a method's own parameters — the method signature is checked _against_ what the decorator expects, not derived from it. Annotate the payload either way; with `@on` the annotation is verified against a real target.

## Config typing

`$config` walks the prototype chain and merges every config it finds, so an intermediate class must not narrow the type its subclasses need.

Left alone, `static config = { … }` infers a **literal** type, and every subclass has to match it — a subclass that adds an option gets `Class static side 'typeof SafeAction' incorrectly extends base class static side 'typeof Action'`. Annotate the intermediate class instead:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"4b9ade483040c1a5e10f5fa18539be778a0cd60aa5f7902e4a4bcf107c078168","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8Y53ABmNx8BwAwhFgewUuYrDY7A4YFCwDCUk5prNEAAmc5ZZarJAARnx212DA8kOhsKc2Xe+Mu11uZCQeOerxweE+rK2Pw8gmEvAAggAjVqkG5oVFoTSsTHbSkAdmJi0Ja0QxIArFsZhS8GKJVKZXK6cd3jiLldJSz7gA2DnUN7c4i86j8kAsDhcPiC/zImRyehxZQGTTaXh6A6GbRmCzhJEHJwuNx4Lw+P0BIIhfhhGyRaJBhQJJKpdKZbJ5KgFIpwUoVaq1eqNZqtDpdSw9Zh9QKDYajCZTRXzHUEsArDWbah6vZUiRmk64q3Mu5IADMp0dmC5H1d5D59CYWHDZEwfENsuNEVl9XiubRsMQyNR6IVM0pxM/avHRMQdt1OyziA96vkci5rsuNqrg8W7OruXwHpSnp/D6gLRGQoL8OCEgvrC8IJvY1IPhiQ7viSxILGOE4kmSM5IURoFZOa66QVKrKakqsE7gQe7fIeHiMMeWinhgfAMbC8RgMwnZPhKxwkSAWIfmuAAc37UYgU7kkBUmdgu7xTkyUHsesXHvDxCHuvxnpCTgdiic+NIpPEpAwMCcAAPyybK8nIGMvAAD68G0ihueaUBvtixJ2kq6m/lpdF4K57n6Ugo5GWx9ymZMwHQOZCK2PYwDIhQvDbthqi4SkvCPLwwKaJYvAAOQAAJtp03TJA2NR1A0TRNQA3OY5iZiK4qXrcJr1EWIbIrwwDmLwvDTGg7D8KExFPuJ1V6AtYBLUtukwE+TUXlBU2sE1FCLQdyV1rwyBNaKbSFBETWTDdjxDWAjxOJ2yRIKAsRgHAXRgHgaAII8jxAA==="}
import { Base, type BaseConfig } from '@studiometa/js-toolkit';

class AbstractControl extends Base {
  static config: BaseConfig = {
    name: 'AbstractControl',
    refs: ['button'],
  };
}
```

## Compiler options

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Preserve",
    "moduleResolution": "bundler",
    "experimentalDecorators": false,
    "useDefineForClassFields": true,
    "strict": true
  }
}
```

Stage-3 decorators need no flag on TypeScript 5. `experimentalDecorators` must be **off**.

## JSDoc

The props type works from JSDoc too, for a project with no `.ts` files:

```js
/**
 * @extends {Base<{ $refs: { output: HTMLElement }, $options: { step: number } }>}
 */
class Counter extends Base {
  static config = {
    name: 'Counter',
    refs: ['output'],
    options: { step: { type: Number, default: 1 } },
  };
}
```
