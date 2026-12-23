# Instance methods

[[toc]]

## `$mount()`

```ts
$mount(): this
```

Starts a mount cycle. On a page the registry calls it; calling it yourself is legitimate but nearly always a sign that a [mount strategy](/guide/going-further/mount-strategies.html) is the answer instead.

## `$unmount()`

```ts
$unmount(): this
```

The reversible opposite of mount. It unbinds the cycle's listeners, runs the `mounted()` cleanups, cancels the instance's scheduled tasks, calls `unmounted()` and announces the change.

**The instance stays on its element**, so `$mount()` can start a new cycle with the same identity.

## `$emit()` {#emit}

```ts
$emit<K extends EmitName<T>>(event: K, ...payload: EmitArgs<T, K>): CustomEvent<EmitDetail<T, K>>
```

Dispatches a bubbling, cancelable `CustomEvent` on `$el`, with the payload as `detail`.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"6e50e28b2631698e0689811f83ad643c734cbad53d0d6102db1948bf672ba7d9","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  close() {
    const event = this.$emit('close');
    if (event.defaultPrevented) return;
    this.$el.removeAttribute('data-option-open');
  }

  goto(index) {
    this.$emit('goto', { index });
  }
}
```

- The payload is **one object**, or nothing. An omitted payload leaves `detail` at the platform value `null`.
- A value that is not an object is refused by the type and reported as `event.invalid-emit-payload`. The event still dispatches.
- Nothing in the framework is gated on cancellation.

Declare the names and payloads through the props type's `$emits` key. See [Events](/guide/introduction/working-with-events.html).

## `$on()` {#on}

```ts
$on(type: string, listener: EventListener, options?: AddEventListenerOptions): () => void
```

Adds a listener on `$el` and **returns its own remover**, which makes it a `mounted()` cleanup as it is:

```js
mounted() {
  return this.$on('transitionend', this.handleEnd, { once: true });
}
```

Reach for it when the event name is data rather than a method name, or when you need listener options.

## `$off()`

```ts
$off(type: string, listener: EventListener, options?: AddEventListenerOptions): void
```

## `$query()` {#query}

```ts
$query<T extends Base = Base>(name: string): T[]
```

Every **mounted** instance of `name` among the descendants of `$el`, in document order. A flat array at any depth, not a keyed object.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"9d186cae88f82143b93f2512c1cf2942164c3fe4d3e48b155e89dd95381f0a9d","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAZQ4sHIU22DEQAFZNlllqskAA2LYzXYQkBA9ggpzZd4AJguV1INzuiOerxweE+ZG+9CYbE4PF8/wOMjk9DiygMmm0vD0B0M2jMFnCdgch2crncnm8TP8ciCIX4YRskWibIUCSSqXSmWyeSoBSKcFKFWqtXqjWarQ6XUsPWYfUCg2GowmYJmEIRC1hYBWa0QMO2qP2EmxxzxBOut2piFxAEYydQ3pTiNStj8PIwsNyyJg+BiQfElWAAGbsFKIXjAcy8Wu8MDMO2V1qkY4pADc5keTmms0QAA5IYs4f6kdQUXsPMWyykwydEABmSNE6P3J4vJMUj6p0HUDMgLM5uwYPgNpu8Fttnvg+Zjpa++EB5E7SfgRvinFIJcgS5Rkmx05E0wLcCB3Gk0UYO1VmgfNgTIeJSHgHpGG4SsiAgTFrw9JA4zjAB2YcH39IdxxfNFENUBgjnnEjfxXf9cSA5Nty+dNaSnCJWl4JoYEsSsWX5bkTCwvs43WfEfT9DZn2DDweMsOd3jHOjiRjONISYkCqV3Gh2IPKDCCgPgBK5IxjHiAASABHNoyAwSQTNUAUTGMRgzxgZs0FbX1ULFBzTMFZAxicFw3DwABZCA2miGAoF4WA4H4OJmDVY5pjAJKRAAI0VZUIiiex3IobiwF4AARAB5cLeFsQsRIhdSSPvKTEDHINX2s2zgkUxFl1U+5cX7TT3lA1i9z04suPk/iJH8pyhOMeqcMHQiWsDCc0XknrEAIn9CX60kN2AkbtPAphsy0XMTz8wSzMsmBWErAAJaRwoAGQAUSWO1oiWxA4zmc5JMfb92rRCyHu23aVNXHCEyO5jRrTcaIIMmDeC+3iCoQ3jUwAQUKVssraGhGBs+ky1igA5d9PO8lJfPQzCqFCqUvB8TGfvsNG4oAKl5gADRDLHxwn2GJ0nuAF/neGF1MRFWHxmDFiWfAAdyafBeEVi8cH4dhKbi9zeBLTRLG1mUHqx6J4nMcxkHCsqqd4AAlGASzIKIkrGRhDWKMp+gey7SHiEWAC92FYIR4lsFISlZkoAHUYCyko8bUABJEpOYKko5ZIAmvPFkmYG4P6AZhZrH3UmTX3zmBC6Jkuob62H/o0yYf2gEarBsUVgDFXhHhNs3eAAcgAAWtTpumSU0ajqBomjHzswHMP45QLMh1Q5Qfq1Ki9kjQdh+FCUty15Kt61p8et9IMeh9XmtZaQtAUKrZ/axLWxeEYSb7HkjVEsFt2BwEsjZOyjAx53wzjQSwY9uB8H3nWOs8l7qsBxiLAuKsS5QKgMrZgVQtDHwiFUYk7ASAINXigx4z9aFgG7FQKCzAkCgFiGAOAXQwB4EqCAR4jwgA"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base {
  static config = { name: 'Slider' };

  reset() {
    for (const item of this.$query('SliderItem')) {
      item.$el.removeAttribute('data-option-active');
    }
  }
}
```

For a collection kept over time rather than queried each time, prefer [`$watchChildren()`](#watchchildren).

## `$closest()` {#closest}

```ts
$closest<T extends Base = Base>(name: string): T | null
```

The nearest ancestor instance of `name`, or `null`.

::: warning Always guard it
It is resolved on every access and returns `null` when no matching ancestor instance has been constructed. Whether an ancestor is resolvable from a child's own `mounted()` depends on mount order, so never dereference it unguarded there.

```js
this.$closest('Slider')?.goNext();
```

:::

A child that reaches for its parent is usually a child that should `$emit()` instead.

## `$watchChildren()` {#watchchildren}

```ts
$watchChildren<T extends Base>(name: string, callbacks?: WatchChildrenCallbacks<T>): ChildrenCollection<T>
$watchChildren<T extends BaseConstructor>(ComponentClass: T, callbacks?: WatchChildrenCallbacks<InstanceType<T>>): ChildrenCollection<InstanceType<T>>
```

A **live collection** of descendant instances, in document order whatever the mount order is.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"8432981355de14f5c10410fadf5ffb6ed9bb2c1b99c00f05abefd97e143c53ee","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class SliderItem extends Base {
  static config = { name: 'SliderItem' };
}

class Slider extends Base {
  static config = { name: 'Slider', components: { SliderItem } };

  // Exact `config.name`.
  items = this.$watchChildren('SliderItem', {
    added(item) {},
    removed(item) {},
  });

  // Also every named subclass, through `instanceof`.
  allItems = this.$watchChildren(SliderItem);
}
```

```ts
interface ChildrenCollection<T extends Base = Base> extends Iterable<T> {
  readonly size: number;
  readonly items: T[];
}
```

- **The string overload** looks up the exact `config.name`.
- **The constructor overload** walks the descendant elements in document order, reads their instance maps, keeps the instances where `instance instanceof ComponentClass`, excludes the watching instance, and removes duplicates.
- Callbacks passed to the decorator form are bound to the instance.

::: tip It is instance-scoped, not unmount-scoped
The subscription stays active through unmount and mount cycles, for the whole life of the watching instance, which is why the call belongs in a field initializer. It is never released and dies with the element.
:::

The initial sweep is deferred to a microtask, because the call is usually a field initializer; the announcement listeners attach at once, so nothing is missed. No global instance registry is added — unmounted instances announce from `document`, so one lazy, realm-shared listener serves every watcher and the document holds nothing but weak references.

## `$provide()`

```ts
$provide<V>(key: ContextKey<V>, value: V): V
```

Provides a value to the subtree and returns it, so the call is a field initializer. **The value is provided as it is** — nothing is wrapped.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"ffc7ace2309293fee95f06f34c6275f999b7eb0f757867b3afc34bd976556429","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjAGwEM44ACAZWYEtY5KnDStSDRADYqzGGADmafEmnUx8mBJC8BZSiH5hciAAxVG+Ma0Y1yUgL4V02YwWJ6qNengAUrfuwAlJws7FwAQuwwADwAKpx0NGBQEVEACqQQWFwAvJyRcDAZWXAAfAA6YHwAtlgQ4vlR+lAQjAiIILH4MCFsHAkkpBghELUQRmBoCfRyKQB0+qLy7cjIBnxgANb6+Gho2YgA9IcAVnAAtGgQEMybfGhzIgCuUHyjmqxzsESHrFh8hxAAF0gcJROIkAAmACMMjkimUiAALJ51Jo8AVcDINsYzCALFYbHpEDDHM4cHhCINFolfFhMjhxBhgjpBHNGOMAGZ8eSITjASqcIWcMCsaowPkiUgbeQAbkq9n0IjEEgAzAB2OEKJQqVGkDRaDlgbnyfSGYyw/GWUjWWxIACcZOoLkp7iE1FpHR89KyZEwwVF4slaGlCiV4IkSIAHFqEUgUWp9eiOoGsesjEhLQSbUS7JCTE7MBSOlSPB7vF6fYz/Tx+Gy/nw+U8tpAAO5gcMqlT22M6xCqvUGvANs04pADq2Eu0kwsuktumkVkA+cVKaDBTHRTHFbKlOYAEh9RF00WbmzbYFKPk2MAwfIAwuMvGgANK308tiDt0oUThEfxPBKnBnhegRNp+7bNK07QgMUx6wJwrB/gBPSDAARqwaA1JwVw4d0nBwE8aEhjAPScvUiFcMw4zyJReE9DAsjipMnD8CQcBzJUXQ9EYYjwFMR66KQnCthsHGVFx+GCYIBH3Fw4z0QkTFyGgv6QFMClKD01QQM2UyMBgLAwL+cAQJw9yIWAcCtmQcCVEomRPPI+ADGQwzNjpemWVAnCeZMcycAAchASgypwpCMTAURcBZUWkMwd6ISMYwTGglStoQhScLAoQ2lhCl8FwolKFANrtpwN4wNknDSWFel8Mw5loFwkXMVM8gQPACxgl2iBRnisjaoiMaJkOHSHpk8Fpua47mNatrEtCqqzsWbjUp4nr4uMIi1kJj6TIkD5Pokb4YB+55fpenYQn1PYGPCfZLYOybaHWZD7c+o4Zv2c1TsSkKQitrilu6n2VgyfrMgRog0Hy3A8qKzDRAKYDCuZyR0HyYBPNUaFkPKYD2KU10SNC0IDQ9iIAKzPVoyo0F9xgJtmC12EiQOuut5ZaH4ARwMEcAI/4yOCsKGywLQWM43jpAE0TPgbPcfD+AAaihfIo2j4uYyK0v4wqYE8ELSOa2LGOS7ruP64TFRVGMDSC/IiNQW0eD3hFmE9EhHs2HwJDIcwgGcWAlQAOrSjQXCFHssgERgYAWJkkBPHACUBQAguFpGTDaLGthHPSEYyhSwFwWkhE8pARSxsBsW5JlmZABFEXAjDSjLnAQGhhSkOxlmd8wMn/oHXucrYSVGDZwnjDA3VqMsSCrOm2xULs+xwEcpwXFcNx3A8zyvO8ohfDAPwNocRrPocjuI3MuzVMwwKgiAyo3WTmr3UNuqjS9N/+Iz8Zfo5mnGTDm84uZg2XFWSGwRtYW2xlbd0r9SaQlUINOMiAaY/y0HAgByIgGsyhAWJwzpVog0XDzaBTJggdUCodTgPhgg5FKH+CAAgSaZiRBOdBfZVDgjGiAWhtJsTfSwSzXM8Z7DPw5LAJgfQuCsjINMJIKRGhZVNvTPgjARjGh5JwPIwARRiiAgAckUaQExnB7AE1Fg2fReFCoHmkjAHw5iPqJF/KbIU9MgJ/2YD4QxcC+QmCsYECgoshRCPoHyRh+iWHAEcKLewgQ5b6FXKwJAoBEhyEFuMPAZwQD2HsEAA==="}
import { Base, createContext, signal } from '@studiometa/js-toolkit';

const SliderContext = createContext('slider');
// ---cut---
class Slider extends Base {
  static config = { name: 'Slider' };

  api = this.$provide(SliderContext, {
    state: signal({ index: 0 }),
    goNext: () => {},
  });
}
```

Instance-scoped: never released, and it dies with the element. A component whose declaration is withdrawn keeps providing until its element goes.

## `$inject()`

```ts
$inject<V>(key: ContextKey<V>): Promise<V>
```

Resolves with the nearest provided value. **When nothing provides, it never settles** — a missing provider means "not yet", not "no".

```js
async mounted() {
  const api = await this.$inject(SliderContext);
  return api.state.subscribe((state) => this.render(state));
}
```

The pending request is **unmount-scoped**: `$unmount()` cancels it, and a new mount runs `mounted()` again and asks again.

## `$injectSync()`

```ts
$injectSync<V>(key: ContextKey<V>): V | undefined
```

The value, synchronously, or `undefined`. For the case where the answer is optional and the caller has a fallback.

## `$read()` and `$write()`

```ts
$read<T>(fn: () => T): ScheduledTask<T>
$write<T>(fn: () => T): ScheduledTask<T>
```

Schedules a layout read or a DOM write in the frame's matching phase, tied to this instance. `$unmount()` cancels the pending ones.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b10b232776562f97e931c674e6e444c9aa15b397816a44f0c1893e5a351835cb","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Reveal extends Base {
  static config = { name: 'Reveal' };

  async mounted() {
    const box = await this.$read(() => this.$el.getBoundingClientRect()).promise;
    this.$write(() => {
      this.$el.style.setProperty('--height', `${box?.height}px`);
    });
  }
}
```

```ts
interface ScheduledTask<T = unknown> {
  promise: Promise<T | undefined>;
  cancel(): void;
}
```

Every read runs before every write, once, before paint. A `read` scheduled from a `write` runs in the next frame; a `write` scheduled from a `read` runs in the same frame. See [The scheduler](/guide/going-further/scheduling-work.html).

## `$warn()` and `$error()`

```ts
$warn(code: ToolkitDiagnosticCode, message: string): void
$error(code: ToolkitDiagnosticCode, message: string, error: unknown): void
```

Report on the [diagnostic channel](/guide/going-further/handling-diagnostics.html) with this component's name filled in.

```js
this.$warn('carousel.no-slides', 'A Carousel with no slide does nothing.');
```

## What does not exist

| Not in v4      | Use instead                              |
| -------------- | ---------------------------------------- |
| `$parent`      | `$closest(name)`                         |
| `$children`    | `$watchChildren(name)` or `$query(name)` |
| `$root`        | `$closest(name)` with the real name      |
| `$update()`    | nothing — refs are live                  |
| `$terminate()` | nothing — there is no permanent state    |
