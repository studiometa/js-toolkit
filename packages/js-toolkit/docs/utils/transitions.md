# Transitions

```js twoslash
// @twoslash-cache: {"v":1,"hash":"7d5c92c816440f40503399129cef0568cc7cf850a1cab25e6e59e1e0c66c16e7","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvGGBqkAKqWZg47cZMYxWiXgAl5AWQAyAUVYwAtjLQVeELOpU7Fy1Y4DyDiSu46ACqQQFuxwMAA8RBDsUAB8ADpg7BZYEKRo0rJkLipq3pQgUBAiCIggAErCvGj4MBlyVUo5jnZSytLmVrIAdAkJ8jV2WClutVDspDBi3gDkcLwABmgQ87wirFyhc8wTq+bbMFAC43BoOgDuavgL1mQA0jAwWCupCfN7JPePK9UwGLz7vBO7FYrBaVQGWks1gEgQs4Nq6xODVcuUktmUh2YryWKxOzBovHM/HSACMYPh2GBDvx2ABzfBoOY/Fq1MmU2n/IYcA5dfJoZi0krIZAgDhgADW+QZaCwcEQAHp5QArOAAWiWEFY4rUXROgjGQRg/K6sCI8sE4lYcHlaEabm8cC6DIsrAAxDc0nbUWAQABdX1UPFpJAATio5jAtOqSAAjABWKj80i0o14D3Ze2SfJi3CIAAMVBE+G2zDEZFDAF8KOhsLmCMRy4m6AxSiwOFw+EJRM13jAM97NNo9IZTB1rLZ7I45bx+x4vJIeP5YSFwpFovFEslUule7O8lRCsU8BUpMze8imt4wW1IZ00LzEwKhSKxZKqNLZQrlWqNVqdXqDSsY1TXNS1rVtFEpydNAXVdXsIMvLN/UDJMWwAJgANnDGQo3wWME2obYUxbUUYGYEg9yzcNKVzAsQCLEsy3IRBMKrGscDwQgSHIJt6CYNhOB4ARhCmSQL0zMBBx0fRjDMKFZFsMBmCsdxSAAZUwcxpxOUh2V4AAfGcvUcDSMC02wLGgGAAH4dDiEBxQeLB7IM3h7ImSySHs3xeACIIVwiKJYgSJIUjScTvXyQ8SnKSpmF4ABhNS1Ii5oxJvMdul6MAAEFUqvIMaEOM4KXMf5IB+UgWV4UhhDmMTmTgZTalvaFKTkWqHDgELTnhXh2rITqiuqjyGzmEr8X69JmC5dgDnKw4JjgTUSDgWxlv+VY2HMUgEmYM5mFySMpv6uYwBgbjCRgYleAOo6OX4VJyoyYqKSLW7gVBCrVkNB9CMFJBhRALASwsfJLNgXgAHUakqvrFmWQF+QJEJeEchw7Cq0aSExdJmRkKBeQDF9KTfAg0BlOVFRVdUIE1bV7wAiQgOYE0LtA4FwOMh1oNghCJL9AMQEKpAABYAGZsMjaNEBjOik2IvB+ci6jzqQOiGKUJixfFishZEKy8FC7deGAOosm5tErvIvtLbAWxleaCsYSCXhpgAASZw1+W/Wn6bUDmrWmABucGjWYJBQGbGRVCzUoVRACsKyAA"}
import { enterTransition, leaveTransition, transition } from '@studiometa/js-toolkit/utils';
```

Promoted into core from the migration set, beside the easings, `spring()` and `smoothTo()`.

[[toc]]

## transition

```ts
transition(
  el: HTMLElement,
  nameOrStyles: string | TransitionStyles,
  mode?: 'keep' | 'remove',
): Promise<void>
```

```ts
interface TransitionStyles {
  from?: string | string[] | Partial<CSSStyleDeclaration>;
  active?: string | string[] | Partial<CSSStyleDeclaration>;
  to?: string | string[] | Partial<CSSStyleDeclaration>;
}
```

The three-state dance every CSS transition needs, with the frame boundaries in the right places:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3c691516325916983ac0e2cffe0936886fe8855ab6bb1395abb83892f65832f8","data":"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"}
import { transition } from '@studiometa/js-toolkit/utils';

const el = document.body;

async function run() {
  // The class form: `fade-from`, `fade-active`, `fade-to`.
  await transition(el, 'fade');

  // The inline-style form.
  await transition(el, {
    from: { opacity: '0' },
    active: { transition: 'opacity 300ms' },
    to: { opacity: '1' },
  });

  // Keep the `to` state when it ends.
  await transition(el, 'fade', 'keep');
}
```

`mode` decides what happens at the end: `'remove'` (the default) clears the states, `'keep'` leaves the `to` state applied.

Each of the three states takes a class name, an array of class names, or an inline-style object — [`setClassesOrStyles()`](./css.html#setclassesorstyles) is what makes that work.

## The two directions

```ts
type TransitionOptions = {
  enterFrom: string;
  enterActive: string;
  enterTo: string;
  enterKeep: boolean;
  leaveFrom: string;
  leaveActive: string;
  leaveTo: string;
  leaveKeep: boolean;
};
```

One option object, so a component declares eight options once and both calls read the same thing:

```js
await enterTransition(this.$el, this.$options);
await leaveTransition(this.$el, this.$options);
```

### enterTransition

```ts
enterTransition(el: HTMLElement, options: TransitionOptions): Promise<void>
```

### leaveTransition

```ts
leaveTransition(el: HTMLElement, options: TransitionOptions): Promise<void>
```

### TRANSITION_OPTIONS

```ts
const TRANSITION_OPTIONS: Record<string, OptionDefinition>;
```

That option set as a `config.options` fragment, ready to spread:

```js
static config = {
  name: 'Panel',
  options: {
    ...TRANSITION_OPTIONS,
    open: Boolean,
  },
};
```

Which means the eight names, their types and their defaults are declared in **one** place, and a component that wants them writes one line.

## Testing them

::: warning A transition's end state is asserted by polling, never by `settle()`
A method that starts a transition does not hand it back, and a kept end state lands only after `nextFrame()`, the `from` and `active` states, and either a `transitionend` or one more frame. `settle()` is generous rather than deterministic, which is a flake that passes alone and fails under load.

**Polling for an _absence_ is wrong** for the mirror-image reason: `leaveTransition()` clears the other direction's `to` state **synchronously**, so the poll passes before anything has happened.
:::

See [`waitFor()`](/api/test/#waitfor).

## What is not here

Time-based playback, stagger, sequencing, morphing and text splitting are in the separate `@studiometa/ui-motion` and `@studiometa/ui-gsap` packages. `tween` and `animate` are not shipped.

`exit`, `layout` and `layoutId` are not an engine's job — [`viewTransition()`](/api/scheduler/viewTransition.html) solves them, and it is in core.
