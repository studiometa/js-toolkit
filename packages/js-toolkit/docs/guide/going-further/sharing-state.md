# Shared state

Two components that must agree on something share it through **provide/inject** — the shape of Vue's `provide`/`inject`, with the mechanics of the WICG context protocol.

[[toc]]

## A typed key

A key is a value, not a string, so keys cannot collide:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"679dade20075b17a5d35d7d969706d08f3f42b2eae35f2e977c3aaf86120302d","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEaRjMaAYUk16AHgAqvALy9hAa0gB3MAD5GsODPZZxkgPyJecNKXZgA5t0dKwKtAGkYDA0TAB0wdgBbLAhSNGlZeRgfP0oQKAgRBEQQBUSaXmZeTBwoaWU6eL0ggDo0tGZ3bORkEA4wPTT8NDQsOEQAegGAKzgAWjQICFY9djQa50EoCUiYBprYIgHmLHYBkQr6ffzkw/nuyNYQAF1rqmdmOKQATipWGA80fCQARgBmKgNUjuNZ4GRyRRnNLtXCIAAMVBE+EezDEZBeAF8KOhsLCCMR0YDKkw2JweLw3DRSPxUTBeABldjuMBsDTaXQdIymcJRGJxBlMllXKgZLJ4ACCvESYnYJF4RDYgjphjm+CcGFE+FIkgggjgTkEACNLK4bBIwHA6vcgQxEAAmV5tD7uL5IABsgMeINtIEZzLY0LcsIRICRKLR5HtzyxOJweEIJHIRPoeEpZBpIjp9I4sFI4t2aQeT0QAA4Q+9Pt9EI6gd68Nn2Ln8+xA2BYXbEcjSKiqb84THqLj4wSk9RiTlGFhtTg4hg+A2m7sFg0aI4/ULVMBwrwdxSwLBaI4wIJIoayABube7yYNVhHk9n0iXsAYkyFm0vAAsb2drsQAFZPWBUEcgeGhW1hAFQy7Ht0XtAcSjxBNCTHFMJ1JLg+DTalaQFf1WDZHR9C5MIImiWJ4nXAMRUybIQElaVxDlBVWCVXgVS+dVNW1SA9QNY0rDNSRLXfR5bR+OEfh/St3SAuscio4U2iDJAoLDbsI0xbFBzjHJkNHVIJynCAZ0wLD9zoe9TxQotxIk6SXSrQDqC9ECQDcA8INUztw17RAfhLBChz0kd6nHEBJ2nMgzOKCBbysx9ROLH47WcitHKQZzazcm9qOUttvOg3y4L+P4gt0/FEzCtCItWL5oHnHMyGbGp3AgAA5SpGC8eUIEbJLxM/NLfyrD0XOAn02s6lM3hUxBvyKjS/LtcqkNC5MfQOC1KKa0gUkqbwzkCYIF2a3Y32tMTfgAdmuhy/3+OS3NOvaoVmgrEDuxbYMjf5VuHKqNpJDhMISCFTl8SpVBe5szAsQTbDABwnBcNxPEOyH6GO6HdthnlyP5cEkn2mb0lovA8nBwpilxMotr8XhqgwK0XKaJAWnyzoqG6Xp+iGUYJimGY5mXJYVjWZgNhgLYdj2enKmOcGSfONBLhuO4QFs35nig9KHqg7LNpOZWvM+nylrgh1/pCwHUJ9bCMyzXGC0u4s7ThL69arGtXJ9GGXfy2EvvUn6kE/MqNYOWBUwJ+JgDB4mzgoGmcDwoVeAxARtUiXgAHIAAFFmWCA6uYEZxkmaZZjQXPnx5SGcMzBlnfYXgtykFGkjXQVWXjjzLN4Y9rKfWL4sHh8yAzkxnx3Kaup6og+qgZ8MXCcI6D5eItucZvGzIZX2SJyFMbQHG97zc7GFzuBdtz7hzzSUukFASoPjgc08DQBAMQxIA="}
import { createContext, type Signal } from '@studiometa/js-toolkit';

interface SliderApi {
  state: Signal<{ index: number; total: number }>;
  goNext(): void;
}

export const SliderContext = createContext<SliderApi>('slider');
```

The description is for debugging only. The identity of the key is what resolves.

## Providing

The coordinator provides what a control can ask for. **The value is provided as it is** — nothing is wrapped, so the type of the key is the contract from end to end:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"d068eb1815a038a30bff63af84b2bf39500f1098f60ba6bfc09063fc2c1e9661","data":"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"}
import { Base, createContext, signal, type Signal } from '@studiometa/js-toolkit';

interface SliderApi {
  state: Signal<{ index: number; total: number }>;
  goNext(): void;
}
const SliderContext = createContext<SliderApi>('slider');
// ---cut---
class Slider extends Base {
  static config = { name: 'Slider' };

  api = this.$provide(SliderContext, {
    state: signal({ index: 0, total: 0 }), // what changes
    goNext: () => this.goNext(), // what a control can command
  });

  goNext() {
    this.api.state.value = {
      ...this.api.state.value,
      index: this.api.state.value.index + 1,
    };
  }
}
```

- The **scope is the subtree**, and the nearest provider wins.
- A reactive value is a provided `Signal`. A command surface is a provided object.
- `$provide()` in a field initializer is **instance-scoped**: it is never released and dies with the element. A component whose declaration is withdrawn keeps providing until its element goes.

## Injecting

| Form               | Resolves                          | When nothing provides                                 |
| ------------------ | --------------------------------- | ----------------------------------------------------- |
| `$inject(key)`     | a promise, awaited in `mounted()` | it never settles: a missing provider means "not yet". |
| `$injectSync(key)` | the value, synchronously          | `undefined`: the caller falls back or does nothing.   |

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a6b016aa643a9f1353dac8f11a41771fcffc3ff5e31e875da1830a37f66eaca8","data":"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"}
import { Base, createContext, type Signal } from '@studiometa/js-toolkit';

interface SliderApi {
  state: Signal<{ index: number; total: number }>;
  goNext(): void;
}
const SliderContext = createContext<SliderApi>('slider');
// ---cut---
class SliderNext extends Base {
  static config = { name: 'SliderNext' };

  async mounted() {
    const api = await this.$inject(SliderContext);
    return api.state.subscribe(({ index, total }) => {
      this.$el.toggleAttribute('disabled', index >= total - 1);
    });
  }
}
```

The pending request of the async form is **unmount-scoped**. A new mount runs `mounted()` again and asks again.

::: tip Which form to reach for
`$inject()` from `mounted()` is the default: it waits, so mount order does not matter. `$injectSync()` is for the case where the answer is optional and the caller has a fallback. The [`@inject`](/api/decorators/inject.html) field decorator asks once, at construction.
:::

## Page-wide state

`provideRootContext(key, create)` makes the page-wide case the outermost scope of the same mechanism. The value is provided on `document.documentElement`, so a request from anywhere reaches it by bubbling — and a nearer provider still wins:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"7e3d1b4f0b72f553913a29f5590ca8e5bc02f3b2ffa53b435be03daa3fbd941d","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAkfwEMwwYANnETsAstywAeXhgrsZAPkog23Ug0QA2ABxUBMMAHM0+JLuprDMDSC69+Q5QICW/JAEYqd0t0Y1yWgC+FOjYuIgExGTKNPR4ABTcLtxwAJTsrgBWMH4AwiyxaADKGGCMkuJSbKSuhnIArmAA1pAA7mAKCvGCIgCi+gC2BmhyTTAYIvlghQDS4xUSktW1Dc1tHQqpIpVLaDVGqy0Q7QrsAD7sjbAAZq4wUAA6YM4DWBDqGWDZeQV0xaWMZRQCCMBARABK8AgAhI7BMMHY/DU8A4WFIxGcsCg7CISXqCLgAPw6Mg9TgAlk7He7FI1nqpDA7AABlcYLd+FAmQA6GLcQxg5DIEAuZrKfBoNBYYQAemlmTgAFo0BBoU1nGguWx6lBnBAhmhuFzYERpRJnNLmNM/tKsjk0FNCiUylzxQMBCAALoeqiqdRmTzCgzGUyIdwAdioBtIVhstp+VvoTsBejuSAATF4eD4/NFEGngqEcHhCCRyJG/kwWGx2D12AAJAAqogAMv0YENpspfRoAJw9vRBkzpyOWax4QROVN5zNqXz+dMABgL1DCxaiZeoFYilurABFuAbcjw+IJhOwHX85hgFlU9itLmtjhsu1GNO4FwBmAdGIehjMWaMxwifdD2PBwEBTNxp1sLM51zNMABZl0wIsIhLaJyziCJEmSNJ2DRDFYHBFV7V+egb2kMBKUULoxgmc8yLQK8KJkOQaLkRhaQPGARHidIAF5Th2Vj5CozZtkWETFCeF43g+AiiExGBiIgUiEwYKhgVBPAAAV0UU2B5HYLT6g7NAFVaJScTxBFOJgbjsRYRgERwUh2Dorl2AAOXs2k3IUpTSDgKlSxqQz1S5J4nhU1F9MC4LkXwvkYAVFxrmsF4EV4bFGHsVT2AAIwRHU4DeOB7h5Ed+SQQVhVcJoxQlKVEFleUlRVAQ1Q1LUdT1axDWNU0sHNS1CmlAKiJIi96BdNA3U9b0VFfDw0wXb9gw8cwoxjPAJuUqbGMnKD/28OCAgQ9xkNXND1xiLdbCrDgQO4I97FPSZGOYnZlgOB8jhOJQfWW0MP37QMfxDdx/22oCQGe16T0cSDwhO2CcwCTQlxCFdUMiUs7qwkBcTcyoJKwKZqnqPx3iefhWnYPj2EEsRJKotixIZgBqD8QrIAQIG4KA0hfNQ300L9wY2xAJZhmxKiOlGZ2zedEG0JDFuYWA8FldgimYHBHP85KLKUuRaTgaESGxeF2DgbghnYVpuEpJFzY4W4go1J4dw4OxEeC/innYT5vjUx0AW6AQ5HhsDT3SAB+eP8LiybVOmtB4hjt6hDkRnmbplmsD41IAG5lH1bgkFAP4DDgXUwDwNAEECQIgA"}
import { createContext, injectContextSync, provideRootContext } from '@studiometa/js-toolkit';

const DataChannels = createContext<Map<string, unknown>>('channels');
const el = document.body;
// ---cut---
// Scoped or page-wide, resolved the same way, nearest first.
const channels =
  injectContextSync(el, DataChannels) ?? provideRootContext(DataChannels, () => new Map());
```

`create` runs at most once per key, and nothing is created at import time. A root provider cannot be disposed and it outlives the instance that asked first, because it is page state.

`withGroup` is not ported.

## `Signal`

`signal(initialValue)` is a factory over a closure. The accessor is `.value`:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5e6bae8295e85f9d59ffb590205cee82faca8abe70e47ec51649b8040a9d8b77","data":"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"}
import { signal } from '@studiometa/js-toolkit';

const count = signal(0);

const unsubscribe = count.subscribe((value) => console.log(value), { immediate: true });

count.value = 1;
count.value += 1;

unsubscribe();
```

**A write settles synchronously and the newest value wins.** The delivery loop re-reads the value after each callback; if the value moved, the loop abandons the round and starts again on the new value, so a subscriber not reached yet skips the old value. Delivery stays in the same task.

::: warning A subscriber that writes on every delivery live-locks the loop
Guard the write, or move it out of the subscriber.
:::

## Reacting to a provider that appears later

`subscribeContext(el, key, onProvide)` is the subscription behaviour of the WICG protocol. The callback runs synchronously for each answer and receives the value and the same unsubscribe function the helper returns:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"4c589cac947f7aeda7b8c5d2bd2055e82e6f7c2091cc407a7485a09faf11a600","data":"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"}
import { Base, createContext, subscribeContext } from '@studiometa/js-toolkit';

interface GroupApi {
  join(peer: Base): () => void;
}
const DisclosureGroupContext = createContext<GroupApi>('disclosure-group');
// ---cut---
class Disclosure extends Base {
  static config = { name: 'Disclosure' };

  group?: GroupApi;

  mounted() {
    return subscribeContext(this.$el, DisclosureGroupContext, (group) => {
      this.group = group;
      const leave = group.join(this);
      // The teardown for *this* value.
      return () => {
        leave();
        this.group = undefined;
      };
    });
  }
}
```

- **The trigger is the mount announcement**, not a broadcast from the provider, and it runs after `mounted()`.
- **A new answer replaces; it never accumulates.** The teardown runs before the next _different_ value and on unsubscribe. An identical value is not an answer.
- **The registry holds nothing.** A subscription is anchored on its consumer element through a `WeakMap`, and the iterable index holds `WeakRef`s that the sweep prunes.
- Callback and teardown failures are isolated, so one consumer cannot stop the shared sweep.
- Two `contains()` calls bound the cost per mount. A mount that changes nothing checks nothing.

## Groups of peers

`createGroup()` holds a `Set` and a `Signal`. It names no group and resolves no scope — the coordinator owns the membership and gives out the ways in:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"655c12f81c76d15623983338eafed9979fab53c96eb553db901307ed2b48ba03","data":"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"}
import { Base, createContext, createGroup, type Signal } from '@studiometa/js-toolkit';

interface GroupApi {
  members: Signal<readonly Base[]>;
  join(peer: Base): () => void;
  open(peer: Base): void;
}
const DisclosureGroupContext = createContext<GroupApi>('disclosure-group');
// ---cut---
class DisclosureGroup extends Base {
  static config = { name: 'DisclosureGroup' };

  #peers = createGroup<Base>();

  api = this.$provide(DisclosureGroupContext, {
    members: this.#peers.members, // the members to read, in document order
    join: (peer: Base) => this.#peers.join(peer), // returns the leave function
    open: (peer: Base) => this.open(peer), // the invariant stays here
  });

  open(peer: Base) {}
}
```

- `join()` returns its own `leave`, so a member that moves to a nearer group leaves the old one first.
- Scope comes from nearest-provider-wins, so a nested group takes its own members only.
- **The membership is a value.** A coordinator subscribes to it and re-checks its invariant on each change.
- **Document order is the tie-breaker**, so the markup decides which peer keeps its state.
- Nothing sweeps disconnected members. The teardown of the member removes it.

## How the mechanics work

The consumer dispatches a bubbling, **module-private** `js-toolkit:context:request` event carrying a key, a callback and a subscription marker. It is deliberately not part of public `EVENTS`. The nearest mounted provider answers and stops propagation. `provideContext()` replays the requests that have no first answer yet, which is what makes mount order irrelevant. `injectContext()` and `$inject()` are one-shot.

Outside a component the same three functions work on a bare element:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a4afdc2f6fd701f6bc05a43918ff6863c2db6cccbf30348cac28d2cebb2fcab6","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAiIEMAbAVxiJ2YPgFsARmUog2XUg0QAOKjxhgA5mnxIArFTRz1MBSG79cKgJZhciAAxVG+OV0Y1ySgL4V02WwWIpfToTZlYOKEs4LAg4QXYACgBKdgBeAD5OCEsoaVl5JABGPRBVDS0kAHZ9Q2M8SOjYi1LrWwcQJxc3KURi718cPEIScmD6PATeSy44FKxSYhyYAGEWGnoAHhEJMnSEmB4hAFFVUTU0CnYAaxgMIVWwdbQAaVutsUlSdMuzASFtz5JITAAA6YHYEM4vD+wg+ZAA3GDIewGjE4kJkmlMkRslBEWBPGDLKIYvJ2PNFrAHk9pFAIIwEIgQAAFBZEJbsLhQ8ycMjiLhoYnsABmEFInPYcD44jQpBgMAAdOwACr4GDCGByeAcCns2DigDu1jgCukBnUjOQyBaYCu0nwaDQWDgiAA9K6AFZwAC0aAgEB4V0saAVbD4kQgZwMCtgRFdXCwlldYSert1S2pIQVDtEPBAAF181R8goAEzVUpqTTaXoAFhqpCMJnTVLWIWkPFaSHanVIrncSHL/WofiGgVG1HbTLCbHYByEAAllQBZAAyJxgZ0eeQMBUQtdLKirFUQh+otRMBw7Xfsjmcfe6HgPw8wgyZwyCk/G05Ys9ed3YTN6H/d4di+Hc5AUWsADYj3KGsAGYGybPB/2vGxuzvLoB33aCX1Hd9xzNKcOl/HUFlEKJ4lZSMqNAz50ggvdoPrSt4KqZC6iZClKLidDbEKLCHxwxR8LfAIRmI79SPCdhGC4MBGHnRIUgyLIciYhRKiQtjqyQWDz0bLiOgUpS8ysDDeiE/sekKSoxP8D8JxpJlJk7GYUmsD0YDcIC0Ho3Z9kOdgNy3C5rlue422At4AV2IF2FBcFIR4qihBo3iYACr58WReTFOUzE1JxHJ8UJMBiVJDgvJ8tA/NpelGRAAAleAAxIdgtHVGwtVnFsYCgbkBBFMV2AAAxuDAxsuSADXYUaDTVcEuX60gwQTHA5BNFV8Cidg5QARwEWc9pYGBvTgQg0CELqRUsUhZwUuADTISVjDQVQ4E6tVyQoqjOTAKAwTlURAi+27DuOkMwTBVV1VSuJJQMDAvpwQHrHUdhFssVRhAgX7KVeugojQbaxvyszkjG/bNzB76BTBNHIg0Gmju1AHBrpeA8a0DHOWFdwAYB56yFNGoLSQK0bTtKgHSdF13S9X1/UDYNQzQcNLEjYwuBjGA4wTJMUxCV0at86KQxzPNC2LXcFEUViyj03odN3FCmTNuqLf4oprMfQdRJ8EdxKcqTQjIudgqXNdQvOTSkAATmUXSTzPN3jKvCyBL9nDnyD19HKIsZw9k/8oseEIQLi8Dbcgoo7DPJ2T1di9UNuH2rI6e8bKfPD84IiTPxcmTZ1ELgMEkf44XFAAfdg+EBmBhVaXJa73QpCkd48axKdOTDHifmk7Syz17Hv9IcsdJOLiYpg89hPb8gBlDBFOyvZlNjx5Lkm8unir6e6QErV3YHPBesBl42CBhVEkYpqpgG8ubCu9AX6KQagyPArU4DtXVLdHqco+psiWINX46o4CvycAsSAfA4A8AwJcUacoNakHBGNcBS8V5jTFueCWKBrTHxlgQR0zo3Seh9H6AMQYQxhgjFGXWsZ4yJmTBbU2CDarPwodmNAuYCxFhkHbIopZG7byKBWPeeBH4W1QYwDup9u7+zrJfQi18vwl1nMpaO65ThxzXgoTe7Qm41jTq3JkmcbS2DsdhHoCFSxOMHs5EiM4OBl0AhbABYFGK+KKLWLe7FEAtyMiYNCWdBw52iXhPRzBYBMAjsAIaMBLioiaOwTwaQCZ6hWBbIKlx/yXAPEkfESTEoE0ypcCmBwWltMscgtA3T2D/gGWCIZB9JBTLUUgp41i5kLPhNIORSBQAhDUHALWYA8CkxAJ4TwQA"}
import {
  createContext,
  injectContext,
  injectContextSync,
  provideContext,
} from '@studiometa/js-toolkit';

const Key = createContext<number>('key');
const el = document.body;
// ---cut---
const { value, dispose } = provideContext(el, Key, 42);
const { promise, cancel } = injectContext(el, Key);
const maybe = injectContextSync(el, Key);
```
