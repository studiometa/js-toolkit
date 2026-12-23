# Lifecycle

**`mount` and `unmount` are the whole lifecycle.** There is no third, permanent notion: a component never declares that its work is over, and nothing marks an instance as never mountable again.

[[toc]]

## The two notions

| Notion           | What it is                        | Effect                                                                                                             |
| ---------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **disconnected** | The element left the document.    | The registry calls `$unmount()`. The instance **stays on its element**, and a re-inserted element mounts it again. |
| **unmount**      | The reversible opposite of mount. | Unbinds the cycle's listeners, runs the `mounted()` cleanups, cancels the scheduled tasks, calls `unmounted()`.    |

A **move** gives one removal record and one addition record: the instance is unmounted and then mounted again, with the same identity, and the state of the cycle starts over. This is the behaviour of `disconnectedCallback` and `connectedCallback` for custom elements.

**Unmounting a parent does not unmount its children.** Each element answers for itself.

## `mounted()` and `unmounted()`

```js twoslash
// @twoslash-cache: {"v":1,"hash":"78af471525674eacde9b544df6a1b0f9ca1170064114be0ac36563988da77f19","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class Player extends Base {
  static config = { name: 'Player' };

  mounted() {
    console.log('the element is in the document');
  }

  unmounted() {
    console.log('the element left, or the declaration was withdrawn');
  }
}
```

## `mounted()` returns its cleanup

`mounted()` can return a function, or an array of functions, sync or async. They run on the next `$unmount()`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"a6e344e772190f71d5bc84c5b881cc01fb4ed3ccf01a20ebf348c72bad97724c","data":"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"}
import { Base, useScroll } from '@studiometa/js-toolkit';

class Header extends Base {
  static config = { name: 'Header' };

  mounted() {
    // `subscribe()` returns its own unsubscribe — hand it straight back.
    return useScroll().subscribe(({ directionY }) => {
      this.$el.classList.toggle('is-hidden', directionY > 0);
    });
  }
}
```

Several cleanups: return an array.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"13f29d639ecb9a18bacafea53e641acf122ab2417714e525330d1c83b039ae64","data":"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="}
import { Base, useResize, useScroll } from '@studiometa/js-toolkit';

class Sticky extends Base {
  static config = { name: 'Sticky' };

  mounted() {
    return [useScroll().subscribe(() => {}), useResize().subscribe(() => {})];
  }
}
```

An async `mounted()` works the same way:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"553ddd826feb7337b273c2dccd38b4fed18aa25568e3b9ebe328cbbaf9e498b7","data":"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"}
import { Base, createContext, type Signal } from '@studiometa/js-toolkit';

const CountContext = createContext<Signal<number>>('count');

class TodoCount extends Base {
  static config = { name: 'TodoCount' };

  async mounted() {
    const signal = await this.$inject(CountContext);
    // Released on unmount, even if the await resolved after it.
    return signal.subscribe((count) => {
      this.$el.textContent = String(count);
    });
  }
}
```

If an async `mounted()` resolves **after** the unmount, the cleanup runs immediately.

`unmounted()` stays available for the cases the returned cleanup does not fit.

## What is unmount-scoped, and what is not

| Registered in                             | Scope            | Released by                        |
| ----------------------------------------- | ---------------- | ---------------------------------- |
| a `mounted()` return value                | the mount cycle  | the next `$unmount()`              |
| a pending `$inject()` request             | the mount cycle  | the next `$unmount()`              |
| `on<X><Event>` handlers, service mixins   | the mount cycle  | the next `$unmount()`              |
| `$read()` / `$write()` tasks              | the mount cycle  | the next `$unmount()` cancels them |
| `$provide()` in a field initializer       | the **instance** | nothing — it dies with the element |
| `$watchChildren()` in a field initializer | the **instance** | nothing — it dies with the element |

A component whose declaration is withdrawn therefore keeps providing context until its element goes.

## "Do this once per element"

Because `$unmount()` leaves the instance on its element, **a plain field survives every move, re-insertion and `swap()` that preserves the element**. "Once per element" is instance state, not a lifecycle decision:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"1822959ec582125a080d8971fed5b6132711e9c26489c5b9c31af248a0eed79a","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Reveal extends Base {
  static config = { name: 'Reveal' };

  hasRevealed = false;

  mounted() {
    if (this.hasRevealed) return;
    this.$el.classList.add('is-revealed');
    this.hasRevealed = true;
  }
}
```

What a field does **not** survive is an element that is genuinely replaced — which is exactly when the work should run again.

## Withdrawing a declaration

When an element stops declaring a component — the token leaves `data-component`, or a responsive declaration stops matching — the registry unmounts the instance and **drops it from the element**, so declaring the name again builds a new one.

That is the registry rearranging its own bookkeeping. The instance only ever sees `$unmount()`.

## Announcements

Every instance dispatches a framework event on mount and on unmount, carrying itself in the payload:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"88ecfea50e08a71d2adb580735a2ba1696c914d334f1cce94b8e824a20335045","data":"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="}
import { EVENTS, type LifecycleEventDetail } from '@studiometa/js-toolkit';

document.addEventListener(EVENTS.component.mounted, (event) => {
  const { instance } = (event as CustomEvent<LifecycleEventDetail>).detail;
  console.log(`${instance.$id} mounted`);
});
```

- The **mount** event bubbles from the element, so any ancestor can follow its descendants with no declaration.
- The **unmount** event dispatches from `document`, because the element can already be detached.
- An instance that is scheduled but **not mounted** announces nothing.

See [`$watchChildren()`](/api/instance-methods.html#watchchildren) for the component-level API built on this.

## Waiting for the DOM to settle

`whenDOMSettled()` is the completion boundary for morphing, fetch updates and breakpoint crossings. It drains the pending mutation records, follows the mutation chains of eager lifecycle work, and resolves after the eager mounts and the teardown:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5a074619e474be6bc350b4c831ae05c65ebc6557f9e5e9d87558215a93ea05cd","data":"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="}
import { whenDOMSettled } from '@studiometa/js-toolkit';

async function replace(el: Element, html: string) {
  el.innerHTML = html;
  await whenDOMSettled();
  // Every eager component in the new markup has mounted.
}
```

It does **not** wait for visibility, interaction, idle or media conditions, and it does not await the promises returned by `mounted()`. [`swap()`](/api/dom/swap.html) awaits it for you.

## Manual mounting

`$mount()` and `$unmount()` are public, and calling them is legitimate — but on a page the registry does it, and doing it yourself is nearly always a sign that a [mount strategy](/guide/going-further/mount-strategies.html) is the answer instead.

```js
instance.$unmount(); // reversible, the instance stays on its element
instance.$mount(); // a new cycle, same identity
```
