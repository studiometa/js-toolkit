# Events

Everything a component announces is a real DOM event, and everything it listens to is delegated from its own root element.

[[toc]]

## The conventions

| Method name         | Listens to                                    | Payload                      |
| ------------------- | --------------------------------------------- | ---------------------------- |
| `on<Event>`         | the component's own element                   | the raw event                |
| `on<Ref><Event>`    | a declared ref, delegated                     | `{ event, target, index }`   |
| `on<Child><Event>`  | a component in `config.components`, delegated | `{ event, target, payload }` |
| `onWindow<Event>`   | `window`                                      | `{ event, target }`          |
| `onDocument<Event>` | `document`                                    | `{ event, target }`          |

Every one of them is bound for the **mount cycle** and removed by `$unmount()`.

## The component's own element

```js twoslash
// @twoslash-cache: {"v":1,"hash":"1e1fb7cf910135011c799269aafffceafda4226ca5e2d67c6ff2eccafa2aaf9d","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrzSCApFJLJzTWaIACsmyyy1WSAAbFsZrsGB5AcDQUcTogAEwXK6kG53RHPV44PCfMjfehMNicHi+f4HGRyehxZQGTTaXh6A6GbRmCzhOwOQ7OVzuTzeJn+ORBEL8MI2SLRNkKBJJVLpTLZPJUApFOClCrVWr1RrNVodLqWHrMPqBQbDUYTKbbNEIhawsArNaIGHbVH7CRObLvfEgS7XW7UvEARjJ1DelOI1K2Pw8jCw3LImD4GJBMHiSrAADN2ClELxgOZePXeGBmHbq61SMcUgBucyPMEepAADkhizh/qR1BRew8pYrKTDx3eAGYCTGSQ8k5gKR80+QM7SszmtHmMHwmy3eG2O32Zmi5uOlr74QHkTsp+Bm+Lw0hl1HCcS47ipwbim25fHuaIgIwdqrNABZAkW8QRAAwhw/A5IwgRRGg1bMGAJ7VkQEDsFA14QvG8YAOwjo+/pUROr4QchqH6lkC5IMOv6rgBwFbgQO40hB2bXNBZB8Jh0Q4XhpFovGuIcQ+frsS+wYeOJDDYu8HHRkSsb3PGQEvMmvFUru1CZpBWDCT0onylhkkYNJSDxouA7UYpULKW+anzji47af+9zrDx7x8WBZn7iAuEOe6N5OesMIKU+8aBpOEE5mpAAiMBlswbSsOprG+SuOlrvpwWpmFNARdmuZ2CeYqSPy3ImPEAAkMCsNWAAS0gALIADIAKJLHa0SOYglHxm5T4/kGb7tawPnvHR/m6fM5Wgem4WCYeOB1Xww0wKNzR/P4/XsK01YZQA8r1gI5FE52tE4LhuHgXg+KQMDMFAVQRKwIQAFSAwABqdcBPWgIPA7wu3HrwEBlrwqw+Idx28Mcdw5fwPilskxwiMwvAcCQvA3XdEAPWAkOhKwSy3F0YC8F96WqNEHbIzK4O8MwhTtgARm0NAI0jKNyCNWHxAC+AXQIuGc1EvD8z4bSqFAyMQLwli4ewWB5bzPhi9zHCtPE5jmMgvUZQAcrwABK2VkFEONjIwhrFGU/QdUepDxJYEAAF7sHTDq2CkJSvXAJQAOowPzJQAIJqAAkiUaNYSU4OQ9w42UfJo7zJ5EFZxdBVfogK1/mtE2LhtoVbVVgnQYQUB8OT92PaX8S1JiMCMLUVOtmg7a+hQvBlrYOMAPzVvzdRLLh3Cz/P31gC9krvTKwMgz3RaMNw0OA1rPQtyLCtk7dHfU6XGPRGQ2OfUdaaE0zdClxzA+K2WmiWOfJv2LhdWX12ikDACIHKrBVBS2TqLGUn8mYuHgGAAA5DEWgN8mjIMJlAWA6tAHnzLG0MADMIjMx6G0UBIhh5tGLObMAlsbb20dl9YhMBXbu2NJ7TCrAfZ+0DsHIQiEdgR0lDHOOicU4lHbpTTurQSi7yWDnGKZEhzTTHEXPACjPxsQrsVAKSBcS10mFGaAIUrA2FFMAMUvBHjjx/rwZBAABa0nRujJFNDUeelpkHdjAOYbmhYljqg5NY2sTMLzJDQOwfgoRyyVl5DWRsH5qzIMCTAZBNjfF1gRmAFC0T0JqT4GEhstlojxHSiQaIWUcp5TQPvXxJTVgXTah1EsfgIZdy0YwZBF0qjEnYCQZB3AGk2J7E4aCzAkCgFiGAxmeBKggEeI8IAA=="}
import { Base } from '@studiometa/js-toolkit';

class Toggle extends Base {
  static config = { name: 'Toggle' };

  onClick(event) {
    event.preventDefault();
    this.$el.classList.toggle('is-active');
  }
}
```

## Refs

See [Refs](/guide/introduction/managing-refs.html#event-handlers). The payload's `target` is the ref element the handler matched, not `event.target`, and `index` is its position in a list ref.

## `$emit()` — a native event

`$emit(name, payload?)` dispatches a bubbling, cancelable `CustomEvent`. `detail` **is** the payload:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"5f3220a830b588ae47251930e05ca9f8b4f16533a1374e3d3a2b9c1531b18671","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAEU4rAgKSc01miAArJssstVkgAGxbGa7BgeIFsUFObLvABMFyupBudyRz1eODwnzI33oTDYnB4vn+BxkcnocWUBk02l4egOhm0Zgs4TsDkOzlc7k83mZ/jkQRC/DCNki0XZCgSSVS6Uy2TyVAKRTgpQq1Vq9UazVaHS6lh6zD6gUGw1GEym23RiIWcLAKzWiFh2zR+wkOOO+MJ11uNMQeIAjOTqG8qcQaVsfh5GFgeWRMHxMSCUvFlWAAGbsFKIXjAcy8eu8MDMe3V1qkY4pADc5ke4M9SAAHFDFvCA8jqKi9h5SxWwUcTogAMxR4kx+5PF7JykfNPkDN0rM5rR5jB8Jst3htjt9mboubjpZ+hGBlE7KfgZsS3FIZcgS7R0k41OJNMG3Ahd1pdEQEYe1VmgAtgVBeJjzARhuGrIgIHYKAb0heN4wAdhHJ8AyDScoJQ8MF2HP8iRJWM8RAlMdy+fcoJgnpCCgPhWQFHkTHiAASGBLCaSRTBAFCJOMRhAiiNBqwkqTKF4LBmAwEFmCgAB+DCsKgXgAB9eAgAAjcoYFuIzeDaRQYArSJuOrABhNpWjCABREhokkTDsOssyLNuYwnBcNw8CBOA1LQS5eGYXhTLaUzTOyFIKAEZgwH4GAhBSnw5PVAB3Jp8F4VYfDUjSIC0uKRAAA1gZJ2FYOrEhRNIkAyEBSB6NpSDABAqC8HxOii5gYu8AyCuaXhnO8fgcl4Br7OYNpWDQDRppgKA6t4MtbAyrKcqENAujARJ3RACF0XjOZf0ff0kBo4N32E0SGHnd4iNogDYw3Cl3nA1jqEzaDYK4hCsWLFIIFqRhjlgWhq0y089Ow3D0QTGiHufMi3ygmHaio9543OH7V0AxjN1AwHqT3EGD2gtTiVgsg+ARuhkbADAMaQPE8TJnGA2e8i8A52hiaQUmV3o+4CKYsC6cgphwfg8VJD4oxjCEkSxIkwmIGk2TvIU3h9dhw2VMqzSdLRgzjMCyz7GM2zYAc7b0NmtzaksLz5N8/SAvMp2QqoMLpUi6LYvixLktS9L+Ey7LcqWBV5N4YrVjK2VreqgyuCWxrmGa1rtQ6lBMh69p+sGmURvYMaJu2tPoniWb5sW5ay1W9bNpN7bdv20hDuTk6zouyYrv7OM5mx0cntfEMPDeppJcQeMCXJ2X5gV2mILYpgjxwOxT14cWuZ5j1bx/fDiMe6FF/fcW143mW1z5qFHkn5VYDF0V7GAOKXgjw9qaEsLwAA5AAARtJ0boyQzQ1DqA0JoEDuxgHMH8eUhZQQak5EA2sYB6zTFOvwUI5ZKx8hrI2T81YIE4JSBA4B6C6wmRwKhPghCGy8DKLwAAchAVS6kbbVmWk1FqZ8RDlVUidIe4CiBsDaD4OqYA1otXiKw+sqwG463eowCBKEIHcHQfWR45hWEG3hnZWgnDNE8JKLwAA8pENhp0IhsBMsHW46VMoGTEcXCRDds7jU8UFZodjtFwF0U0fRBsIHpUAeLYBxjWFmLAL2KgsFmBIFALEAaZ08CVBAI8R4QA="}
import { Base } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  open() {
    // No payload: `detail` is the platform value `null`.
    this.$emit('open');
  }

  goto(index) {
    // One optional object, and `detail` is that object.
    this.$emit('goto', { index });
  }
}
```

- It **bubbles**, so any ancestor hears it — a component, or a plain `addEventListener`.
- It is **cancelable**, and `$emit()` returns the event, so the emitter can read `event.defaultPrevented`.
- The payload is **one object**, or nothing. A value that is not an object is refused by the type and reported at runtime as `event.invalid-emit-payload`. The event still dispatches.

Nothing in the framework is gated on cancellation. It is a channel for component code.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"16469ce33386d9211e776fa86a9d6a0bad9a6be11a45767130119435ba1f7d27","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  close() {
    const event = this.$emit('close');
    if (event.defaultPrevented) return;
    this.$el.removeAttribute('data-option-open');
  }
}
```

### Typing the events a component emits

`$emits` in the props type maps each name to its payload object, or to `void` for an event with no payload:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"16cc25875efe389196be040cbef3c29e0aaa04b8f7335d6ba08c5417e1c5d881","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base<{
  $emits: {
    goto: { index: number };
    stop: void;
  };
}> {
  static config = { name: 'Slider' };

  mounted() {
    this.$emit('goto', { index: 2 });
    this.$emit('stop');
  }
}
```

`$emits` replaces the runtime `config.emits` of v3. Nothing of it stays in the bundle.

## Child events {#child-events}

A parent hears a child through `on<Child><Event>`, resolved against the names in `config.components`:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"e39ac88beeb2a3e455cec30beb6682bc2f109534361c9ec706708aaa6cebb995","data":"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"}
import { Base, type DelegatedEvent } from '@studiometa/js-toolkit';

class AccordionItem extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'AccordionItem' };

  onClick() {
    this.$emit('open', { height: this.$el.scrollHeight });
  }
}

class Accordion extends Base {
  static config = {
    name: 'Accordion',
    components: { AccordionItem },
  };

  onAccordionItemOpen({ target, payload }: DelegatedEvent<AccordionItem, 'open'>) {
    console.log(`${target.$id} opened to ${payload.height}px`);
  }
}
```

How it works:

- **One listener per event type** on the parent's root element.
- The handler walks from `event.target` up to `this.$el`, reads the instance map of each element, and calls `on<Name><Event>` for the **first mounted instance** that matches.
- A child inserted later needs no new binding.
- Events that do not bubble, `mouseenter` and `mouseleave` included, are delegated from the **capture** phase.

::: warning `config.components` is what disambiguates the name
A method name alone is ambiguous: `onSliderDragStart` is `SliderDrag` + `start`, or `Slider` + `drag-start`. The name set from `config.components` is what decides. A child that is not declared there is not resolved.
:::

A lazy child works the same way — the string key is the name, so nothing is downloaded to resolve a handler:

```js
static config = {
  name: 'Accordion',
  components: { AccordionItem: () => import('./AccordionItem.js') },
};
```

## Global handlers

```js twoslash
// @twoslash-cache: {"v":1,"hash":"30147118d23e3eb6664d8f0ac8a5ceff8c36c70c5e577dfc6b70b36d77c069c5","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class ClickOutside extends Base {
  static config = { name: 'ClickOutside' };

  onDocumentClick({ event }) {
    if (!event.composedPath().includes(this.$el)) {
      this.$emit('click-outside', { event });
    }
  }

  onWindowResize() {
    this.$el.removeAttribute('data-option-open');
  }
}
```

- **Scope: the mount cycle.** `$unmount()` removes the listener and a new mount binds it again.
- **Phase: bubble, always.** `onDocumentClick` hears what `document.addEventListener('click', …)` hears. To hear a descendant's non-bubbling event, use `on<Ref><Event>`.
- **The two prefixes are reserved**, and they match before children and refs. `onWindowResize` binds to `window` even in a component whose `config.components` holds a `Window`. To reach a child with that name, use `@on('Window', 'resize')`.
- The rule is about method names only. `onClick` and `onDocumentClick` are different names and both can exist; a click on the element fires both.
- The payload is `{ event, target }`, where `target` is the global the handler names. There is no `payload` and no `index`.

## `$on()` and `$off()`

For an event whose name is data rather than a method name, listen by hand and return the cleanup:

```js
import { Base } from '@studiometa/js-toolkit';

class Watcher extends Base {
  static config = { name: 'Watcher', options: { events: Array } };

  mounted() {
    // `$on()` returns its own remover.
    return this.$options.events.map((type) => this.$on(type, () => console.log(type)));
  }
}
```

## Negotiated events

Two helpers let a component announce a step **before** it happens so an ancestor can take part. They are not `Base` methods and they are absent from `$emits`:

| mode          | asks for   | registers with | keeps                 | on failure                     |
| ------------- | ---------- | -------------- | --------------------- | ------------------------------ |
| **take over** | the action | `wrap(runner)` | one runner, last wins | the mutation is applied anyway |
| **delay**     | the moment | `waitUntil(x)` | many, all are awaited | the step happens anyway        |

```js
import { Base, EVENTS, domUpdate, emitExtendable, viewTransition } from '@studiometa/js-toolkit';

class Panel extends Base {
  static config = { name: 'Panel' };

  // Take over: the code that mutates announces instead of mutating.
  async render(fragment) {
    await domUpdate(this.$el, () => this.$el.replaceChildren(fragment));
  }

  // Delay: the choreography announces its step and waits.
  async close() {
    await emitExtendable(this.$el, 'close');
    this.$el.removeAttribute('data-option-open');
  }

  mounted() {
    return [
      this.$on(EVENTS.dom.update, (event) => event.detail.wrap(viewTransition)),
      this.$on('close', (event) => event.detail.waitUntil(this.leave())),
    ];
  }

  leave() {
    return Promise.resolve();
  }
}
```

- **`defaultPrevented` is ignored.** The step is announced, not proposed.
- **A registration is valid only while the event dispatches.** A listener that keeps the function and calls it later is warned (`protocol.late-registration`) and ignored.
- **The work of the emitter always completes.** A runner that throws, rejects, or never calls `apply` loses the animation, never the change.
- **An unclaimed `domUpdate()` is synchronous.** With no listener the mutation runs before the returned promise exists.

See [`domUpdate()`](/api/dom/domUpdate.html) and [`emitExtendable()`](/api/dom/emitExtendable.html).

## Framework events

`EVENTS` is a deeply frozen object of the events the framework itself dispatches, all namespaced `js-toolkit:`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3832de98eb13b02a7f1b923cc868222c035d4d3b7013e32ed679f9dde349c5f7","data":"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="}
import { EVENTS } from '@studiometa/js-toolkit';

EVENTS.component.mounted; // 'js-toolkit:component:mounted'
EVENTS.component.unmounted; // 'js-toolkit:component:unmounted'
EVENTS.dom.update; // 'js-toolkit:dom:update'
EVENTS.diagnostic; // 'js-toolkit:diagnostic'
```

Component events are typed lower-kebab string literals declared through `$emits`. Private framework transports — the context request, for one — use module-local constants and are deliberately **not** in `EVENTS`.
