# Decorators

**Every decorator is a thin wrapper over a function API that works without it.** No engine ships stage-3 decorators, so a page that loads the package from an ESM CDN keeps `registerComponent`, `$provide`, `$watchChildren`, `$read`, `$write` and the `on<Child><Event>` method names.

Decorators are sugar. They are never a requirement.

[[toc]]

## The six

| Decorator                           | Wraps                                   | Notes                                                                           |
| ----------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------- |
| `@component({ name })`              | `static config` + `registerComponent()` | Registers as soon as the class is defined.                                      |
| `@on(target, type)` / `@on(type)`   | the `on<Child><Event>` names            | The target is a name or a value.                                                |
| `@provide(key)` / `@inject(key)`    | `$provide()` / `$inject()`              | The shape of Lit's `@provide` and `@consume`.                                   |
| `@children(nameOrClass, callbacks)` | `$watchChildren()`                      | Exact name, or constructor and subclasses. Callbacks are bound to the instance. |
| `@read` / `@write`                  | `$read()` / `$write()`                  | Runs the method body in that phase, cancelled on unmount.                       |

Each value decorator works on a plain field and on an `accessor` field.

## A component with decorators

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"6f22f47de6ff43eb0b00a558350bf0dd4f4de9cb567ee52325132631c0914ad3","data":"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"}
import {
  Base,
  children,
  component,
  on,
  type ChildrenCollection,
  type DelegatedEvent,
} from '@studiometa/js-toolkit';

@component({ name: 'AccordionItem' })
class AccordionItem extends Base<{ $emits: { open: void } }> {
  @on('click')
  toggle() {
    this.$emit('open');
  }
}

@component({ name: 'Accordion', components: { AccordionItem } })
class Accordion extends Base {
  @children(AccordionItem)
  items!: ChildrenCollection<AccordionItem>;

  @on(AccordionItem, 'open')
  closeOthers({ target }: DelegatedEvent<AccordionItem, 'open'>) {
    for (const item of this.items) {
      if (item !== target) item.$el.removeAttribute('data-option-open');
    }
  }
}
```

## `@component` and `static config` merge

They merge in a class initializer, which runs after the fields and inside the class definition, so `registerComponent()` on the next line reads the finished config. The rules are the rules of `$config`: `refs` union, `options` and `components` merge entry by entry, a declared value overrides.

A key both sides declare differently is reported as `component.config-conflict`.

**The decorator is applied last**, so it registers a finished class.

## `@on` — a name or a value

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"e365c86c41500ba3e17994cf74e2426df89c97088dfb184bc169d056413e4e35","data":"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"}
import { Base, component, on } from '@studiometa/js-toolkit';

class AccordionItem extends Base {
  static config = { name: 'AccordionItem' };
}
// ---cut---
@component({ name: 'Demo', components: { AccordionItem }, refs: ['dots[]'] })
class Demo extends Base {
  @on('click') a(event: MouseEvent) {} // own element, typed from HTMLElementEventMap
  @on('submit') b(event: SubmitEvent) {} // idem
  @on('dots[]', 'click') c() {} // a ref, named as declared
  @on('AccordionItem', 'open') d() {} // a child, by name — imports nothing
  @on(AccordionItem, 'open') e() {} // a child, by class — the class is the type
  @on(window, 'load') f() {} // a global
  @on(document, 'click') g() {} // a global
}
```

- **The one-argument form types its event from `HTMLElementEventMap`**, so `@on('click')` hands over a `MouseEvent` and `@on('submit')` a `SubmitEvent`. A name outside that map is a component event, whose detail only its emitter knows, so the handler declares the type it expects: `@on('content') inject(event: CustomEvent<{ content: string }>)`.
- **A class resolves to its merged `config.name`** and lands on the same delegated entry as the string form. The class is the type, so `target` is the component and `payload` comes from its `$emits`.
- **A lazy child needs the string form.** `@on('Child', 'open')` imports nothing; a thunk is not a target and both the overloads and the runtime refuse it.
- **A name is a child or a ref**, resolved children-first, so the handler is typed as `DelegatedEvent` or `RefEvent`.
- **A ref is named as it is declared**: `@on('dots[]', 'click')` for `config.refs: ['dots[]']`. A mismatched `@on('dots', 'click')` warns at bind time when the other spelling is declared. A name that matches nothing stays silent.
- **A global target goes through the same binding `onWindow<Event>` uses**: bubble phase, one listener per mount cycle, removed by `$unmount()`. `@on(window, 'click')` types the event from `WindowEventMap` and falls back to `Event`.
- **Nothing is reserved in its string space**: `'Window'` means the child and `window` means the global.
- **Any other `EventTarget` is refused**, by the overloads and by a `TypeError`. A decorator is evaluated once, at class definition, so an arbitrary target can only be a module-scope value.

## `@read` and `@write`

They are **leaf-method sugar: the phase belongs to the call site.**

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"cd7d9c008ffb04863950b2f03279658c6f16c32ec2dc67fae2420c646f901053","data":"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"}
import { Base, component, read, write } from '@studiometa/js-toolkit';

@component({ name: 'Measure' })
class Measure extends Base {
  #height = 0;

  @read
  measure() {
    this.#height = this.$el.scrollHeight;
  }

  @write
  apply() {
    this.$el.style.setProperty('--height', `${this.#height}px`);
  }
}
```

::: warning Decorate a method nobody overrides
A phase decorator returns a wrapper around the method it decorates, and that wrapper is a property of **that class**. A subclass that overrides the method defines its own, undecorated, and `this.method()` resolves to it — so the base's scheduling disappears and the body runs in whatever phase the caller was in.
:::

A **template method** — a base that schedules work its subclasses implement — schedules at the call site instead:

```js
// in the base, where the call is
state.subscribe((value) => this.$write(() => this.update(value)));
```

The alternative, dispatching a decorated method through something a subclass cannot replace, was refused: it would make a decorator's behaviour depend on inheritance depth, which nothing else in v4 does.

### Stacking with `@on`

The skip is keyed by the method name, so `@on` and `@read`/`@write` stack in either order. The order decides what the listener calls:

- a phase decorator written **below** the `@on`, nearest the method, schedules the body of the handler;
- one written **above** it schedules direct calls only.

Write `@read` and `@write` closest to the method body.

## Build setup

Vite 8 transforms TypeScript with Oxc, which passes decorators through untouched. The package itself compiles them with `@rollup/plugin-swc` and `decoratorVersion: '2023-11'`, filtered to the files that contain a decorator. See [Installation](/guide/introduction/installation.html#with-a-build-step).

## The same component, without any of them

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"b81e9bcafa4badb01f7759749081c6a0741ee61e730cc1e86827d9af49323052","data":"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"}
import { Base, registerComponent, type DelegatedEvent } from '@studiometa/js-toolkit';

class AccordionItem extends Base<{ $emits: { open: void } }> {
  static config = { name: 'AccordionItem' };

  onClick() {
    this.$emit('open');
  }
}

class Accordion extends Base {
  static config = {
    name: 'Accordion',
    components: { AccordionItem },
  };

  items = this.$watchChildren(AccordionItem);

  onAccordionItemOpen({ target }: DelegatedEvent<AccordionItem, 'open'>) {
    for (const item of this.items) {
      if (item !== target) item.$el.removeAttribute('data-option-open');
    }
  }
}

registerComponent(Accordion);
```
