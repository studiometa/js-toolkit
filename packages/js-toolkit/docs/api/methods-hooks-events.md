# Events hooks

Five naming conventions bind a method to an event source. All five are bound for the **mount cycle** and removed by `$unmount()`.

| Method name         | Listens to                                    | Payload                      |
| ------------------- | --------------------------------------------- | ---------------------------- |
| `on<Event>`         | the component's own element                   | the raw event                |
| `on<Ref><Event>`    | a declared ref, delegated                     | `{ event, target, index }`   |
| `on<Child><Event>`  | a component in `config.components`, delegated | `{ event, target, payload }` |
| `onWindow<Event>`   | `window`                                      | `{ event, target }`          |
| `onDocument<Event>` | `document`                                    | `{ event, target }`          |

[[toc]]

## Resolution order

`onWindow` and `onDocument` are **reserved prefixes** and match first. After them a name is resolved **children-first**, then refs.

`onWindowResize` binds to `window` even in a component whose `config.components` holds a `Window`. To reach a child with that name, use `@on('Window', 'resize')`.

The rule is about method names only. `onClick` and `onDocumentClick` are different names and both can exist on one component; a click on the element fires both.

## `on<Event>`

```js twoslash
// @twoslash-cache: {"v":1,"hash":"7fa7e767e264964248713851ec22da15ac890d4b9c170fb4ee9382a0172efb57","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrzSCApFJLJzTWaIACsmyyy1WSAAbFsZrsGB5AcDQUcTogAEwXK6kG53RHPV44PCfMjfehMNicHi+f4HGRyehxZQGTTaXh6A6GbRmCzhOwOQ7OVzuTzeJn+ORBEL8MI2SLRNkKBJJVLpTLZPJUApFOClCrVWr1RrNVodLqWHrMPqBQbDUYTKbbNEIhawsArNaIGHbVH7CRObLvfEgS7XW7UvEARjJ1DelOI1K2Pw8jCw3LImD4GJBMHiSrAADN2ClELxgOZePXeGBmHbq61SMcUgBucyPMEepAADkhizh/qR1BRew8pYrKTDx3eAGYCTGSQ8k5gKR80+QM7SszmtHmMHwmy3eG2O32Zmi5uOlr74QHkTsp+Bm+Lw0hl1HCcS47ipwbim25fHuaIgIwdqrNABZAkW8QRAAwhw/A5IwgRRGg1bMGAJ7VkQEDsFA14QvG8YAOwjo+/pUROr4QchqH6lkC5IMOv6rgBwFbgQO40hB2bXNBZB8Jh0Q4XhpFovGuIcQ+frsS+wYeOJDDYu8HHRkSsb3PGQEvMmvFUru1CZpBWDCT0onylhkkYNJSDxouA7UYpULKW+anzji47af+9zrDx7x8WBZn7iAuEOe6N5OesMIKU+8aBpOEE5mpAAiMBlswbSsOprG+SuOlrvpjyTFG0AhVYNiisAYq8I8vBlpoli8AA5AAAtanTdMkpo1HUDRNO13ZgOYfxyoWSzqhyDW1mA9bTGg7D8KE5aVryNaNh+1btdNMDtY1Y11rwTGrehal8AtDa2dE8TpSQ0RZTleVoIw3BjfWjw9k40HMEgoCxGAcBdGAeCVCAjyPEAA=="}
import { Base } from '@studiometa/js-toolkit';

class Toggle extends Base {
  static config = { name: 'Toggle' };

  onClick(event) {
    event.preventDefault();
  }
}
```

The event name is the method name after `on`, in lower case: `onPointerDown` is `pointerdown`.

## `on<Ref><Event>`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"d3f9157279e6625faa26a3d9be58d3655bc97540400a178a92d1fbe3bb8515ad","data":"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"}
import { Base, type RefEvent } from '@studiometa/js-toolkit';

class Tabs extends Base {
  static config = { name: 'Tabs', refs: ['tabs[]'] };

  onTabsClick({ event, target, index }: RefEvent<HTMLButtonElement>) {
    console.log(index, target.textContent);
  }
}
```

```ts
interface RefEvent<T extends HTMLElement = HTMLElement> {
  event: Event;
  target: T;
  index: number;
}
```

`target` is the **ref element** the handler matched, not `event.target`. `index` is the position in a list ref, or `0` for a single ref.

The ref is named as it is **declared**: `onTabsClick` for `config.refs: ['tabs[]']`.

## `on<Child><Event>`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"6e0b3ddc7bb01f813ef0202a7e72a66f28e6b77562b4de8b732d9e7e60ecf02f","data":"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"}
import { Base, type DelegatedEvent } from '@studiometa/js-toolkit';

class AccordionItem extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'AccordionItem' };
}

class Accordion extends Base {
  static config = { name: 'Accordion', components: { AccordionItem } };

  onAccordionItemOpen({ event, target, payload }: DelegatedEvent<AccordionItem, 'open'>) {
    console.log(target.$id, payload.height);
  }
}
```

```ts
interface DelegatedEvent<T extends Base = Base, K extends string = string> {
  event: Event;
  target: T;
  payload: EmitDetail<PropsOf<T>, K>;
}
```

`target` is the child **instance**. `payload` is `event.detail`, typed from the child's `$emits`.

::: warning `config.components` is what disambiguates the name
`onSliderDragStart` is `SliderDrag` + `start`, or `Slider` + `drag-start`. The name set from `config.components` decides. A child that is not declared there is not resolved.
:::

A lazy child works the same way, because the key is the name and nothing has to be downloaded to resolve a handler.

## `onWindow<Event>` and `onDocument<Event>`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"70c90b02eef76278f6cc62af1f0877763f2f799ab0b4d8db15b4d1a9e2e28e91","data":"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="}
import { Base, type GlobalEvent } from '@studiometa/js-toolkit';

class ClickOutside extends Base {
  static config = { name: 'ClickOutside' };

  onDocumentClick({ event }: GlobalEvent<MouseEvent>) {
    if (!event.composedPath().includes(this.$el)) {
      this.$el.removeAttribute('data-option-open');
    }
  }
}
```

```ts
interface GlobalEvent<T extends Event = Event> {
  event: T;
  target: Window | Document;
}
```

- **Phase: bubble, always.** `onDocumentClick` hears what `document.addEventListener('click', …)` hears. To hear a descendant's non-bubbling event, use `on<Ref><Event>`.
- `target` is the global the handler names. There is no `payload` and no `index`.
- Listener options such as `once` and `passive` are not part of this. Use [`$on()`](/api/instance-methods.html#on) for those.

## Delegation

Ref and child handlers are delegated from `this.$el`:

- **One listener per event type** on the root element.
- The handler walks from `event.target` up to `this.$el`, reads the instance map of each element, and calls `on<Name><Event>` for the first **mounted** instance that matches.
- A ref or a child inserted later needs **no new binding**.
- Events that do not bubble — `focus`, `blur`, `scroll`, `mouseenter`, `mouseleave` — are delegated from the **capture** phase.

## Typing

A method named by convention is **not typed by convention**: the name is resolved at runtime, so annotate the payload with `RefEvent`, `DelegatedEvent` or `GlobalEvent`.

The [`@on` decorator](/api/decorators/on.html) checks that annotation against a real target instead of leaving it unverified.

## Dynamic sets of events

A handler name belongs to the class. When the set of events is **data** — one subscription per markup declaration, with its own modifiers — bind it yourself and own the cleanup:

```js
mounted() {
  return this.$options.events.map((type) => this.$on(type, this.handle));
}
```

That is the intended path, not a workaround.
