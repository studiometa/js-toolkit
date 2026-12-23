# Shared state

provide/inject in core, with the shape of Vue and the mechanics of the WICG context protocol.

[[toc]]

## The functions

| Function                                                       | Does                                          |
| -------------------------------------------------------------- | --------------------------------------------- |
| [`createContext(description?)`](./createContext.html)          | a typed key                                   |
| [`signal(initialValue)`](./signal.html)                        | a reactive value                              |
| [`provideContext(el, key, value)`](./provideContext.html)      | provide on an element                         |
| [`provideRootContext(key, create)`](./provideRootContext.html) | provide page-wide, created at most once       |
| [`injectContext(el, key)`](./injectContext.html)               | a promise for the nearest value               |
| [`injectContextSync(el, key)`](./injectContextSync.html)       | the nearest value, or `undefined`             |
| [`subscribeContext(el, key, cb)`](./subscribeContext.html)     | every answer, as providers come and go        |
| [`createGroup()`](./createGroup.html)                          | a membership set with a reactive members list |

From inside a component, `$provide()`, `$inject()` and `$injectSync()` are the same three, with the element filled in. The [`@provide`](/api/decorators/provide.html) and [`@inject`](/api/decorators/inject.html) decorators are field sugar over them.

## The model

- **The injection key is typed**, so strings cannot collide.
- **The scope is the subtree**, and the nearest provider wins.
- **The value is provided as it is.** Nothing is wrapped, so the type of the key is the contract from end to end. A reactive value is a provided `Signal`. A command surface is a provided object.

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a130de5bc56fe65a9ed623a3f74df78ef29ec8423b0322933cf23b8e1e4ccfda","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjAGwEM44ACAZWYEtY5KnDStSDRADYqzGGADmafEmnUx8mBJC8BZSiH5hciAAxVG+Ma0Y1yUgL4V02YwWJ6qNengAUrfuwAlJws7FwAQuwwADwAKpx0NGBQEVEACqQQWFwAvJyRcDAZWXAAfAA6YHwAtlgQ4vlR+lAQjAiIILH4MCFsHAkkpBghELUQRmBoCfRyKQB0+qLy7cjIBnxgANb6+Gho2YgA9IcAVnAAtGgQEMybfGhzIgCuUHyjmqxzsESHrFh8hxAAF0gcJROIkAAmACMMjkimUiAALJ51Jo8AVcDINsYzCALFYbHpEDDHM4cHhCINFolfFhMjhxBhgjpBHNGOMAGZ8eSITjASqcIWcMCsaowPkiUgbeQAbkq9n0IjEEgAzAB2OEKJQqVGkDRaDlgbnyfSGYyw/GWUjWWxIACcZOoLkp7iE1FpHR89KyZEwwVF4slaGlCiV4IkSIAHFqEUgUWp9eiOoGsesjEhLQSbUS7JCTE7MBSOlSPB7vF6fYz/Tx+Gy/nw+QKwMLOMqaHzuDzRcxos3W62NrBaHywE9qgAjMjylsDoVXUTMUfjqekGet+yldfC+QQAByiT5PmCOVKnCIEAEM8VYJVKntsZ1iFVeoNeAbZpxSBfVsJdpJhYuiWbo0hWIA+OKSjQMEmLRJixTZKUcwACQ+kQuh9oKwrthKPDdv4mGznOQ50Muk7Tlhc4Lv4ZGrtuQqbvRnC7ge9BHieZ4XleCqlD4mwwBgfIAMLjF4aAANICYRrY4Z2+G9v2c6cCRI4iiuFFEQO1FLmp5FrpRnCMQZLGHpwx6cKe56XlA16lBQ57+E8uGKUKsl4fIPbSUpKm0RpSmcNpvn6ZpRmaSZbFmRxVncWA9iBE2BluV2HkES5A4+bpdEGa2gWZX5wqha24VoOxFmcdZ17NK07QgMU6GwJwrAOcwTnnmQE6sGgNQBRAAXdG2TwTiGMA9Jy9SNVwzDjPIE19T0MCyOKkycPwJBwHMlRdD0RhiPAUxobopCcAA7hs62VJt/UHYIbb3Fw4xzQki1yGg9mQFMD1KD01QQE8y2MBgLAwPZcC9fcjVgHAx1kHAlRKJkTzyPgAxkMMf0/X9UysMknAY5McycHuEBKDKnCkAtMBRFw4OU6QzCCY1IxjBMaCVMdhCFJwsChDaXUPXwXCnUoUA2sdLb8TA2ScNdpOY3wzDKWgXAU0tUy7vACy3hCiBRnisjaoiMaJm+HSoZk9Vpua37mNatrEtCqqAcWbjUp4nr4uMIi1odImTKZvtiZJGDRKyZAAIL/KU4Z3jrD4GPCT4O6+ybaHWZAB7S2IZs+Nt/sSkKQk7rilu6Yl0gyfrMm2ogdu5nlpRlY56UxuVN1lsVR1rEjQtCesJ4iACsydaDhn7Zwm2Z23YSJF66rvllofgBHAwRwPJXlCo36nBTlxM0XlwWbj4Gz3Hw/gAGqOc5Blb83Bmt9v17xXXqU38kpEHy3e86W3GmbpUNQ6gNDXilZgVU2h4CEuTTqPQmrQJsHwEgzUnIbTAJUAA6tKGgXBCh7FkG2DAYALCZEgE8OA9MCZhzJiNSYNplrHSwT0OATxGSFFgFwL6IQnikHJstWAq1UYg16pAAaE44CMGlKuTgEAxFkDWhDaRzAbpECvo1TkthGZGGhkdcYMBNZqGWEgVY6ZthUF2PsOARxTgXCuDcO4DxnivHeKIL4MAfgNkOEaMShwQE9jmLsaoYCQRd0zNCTU8cDa6mNinXx/gx7GAnrbXMoTZ7AXnmXSsFcmTBFvquaO2toSQlUPrOMiAh7RK0CpeJ8Zc45n/PmVJLsywZPAlWSuwQH56Xyd3VUxT+5IHKeCE21Bv7VORLUqe34CxOGdM7EuoFF5tOycxfcplzKWS4lAbpmZJBxxKU+VQQyU7FTGeUyeyTkT2FBB7WATA+hcFDkdRIsxUic0Uu2PgjARjGh5BZfkIoxS4QAOSPKBYZGcWEGx/JJutM2xBdA+EeRneg9k0puVicwHwwBlLv1UmYHqi4+QmEMoEeyxwTqWCmASBQ8BjKrIiuss8wBHCcHJezTqjMvGZAVowbGTNqjYygFhOKlUqCQVYEgUAzzIZvDAHgJWIB7D2CAA="}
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
    goNext: () => {}, // what a control can command
  });
}
```

## Two ways to ask

| Form               | Resolves                          | When nothing provides                                 |
| ------------------ | --------------------------------- | ----------------------------------------------------- |
| `$inject(key)`     | a promise, awaited in `mounted()` | it never settles: a missing provider means "not yet". |
| `$injectSync(key)` | the value, synchronously          | `undefined`: the caller falls back or does nothing.   |

The pending request of the async form is **unmount-scoped**. A new mount runs `mounted()` again and asks again. The `@inject` field decorator asks once, at construction; a consumer that can wait through several cycles calls `$inject()` from `mounted()`.

## The mechanics

The consumer dispatches a bubbling, **module-private** `js-toolkit:context:request` event carrying a key, a callback and a subscription marker. It is deliberately not part of public `EVENTS`.

The nearest **mounted** provider answers and stops propagation. `provideContext()` replays the requests that have no first answer yet, which is what makes mount order irrelevant. `injectContext()` and `$inject()` are one-shot.

Duplicate bundles share the basic provider and pending-request state through the `context` shared-runtime slot at schema revision 2. The optional owner map, weak index and listener flag use the `context-subscription` slot at revision 1 — and `context.ts` and the `Base` graph import none of that optional state.

## Scopes

`$provide()` in a field initializer is **instance-scoped**: it is never released and dies with the element. A component whose declaration is withdrawn keeps providing until its element goes.

A **root** provider cannot be disposed and it outlives the instance that asked first, because it is page state. `withGroup` is not ported.

## Read next

[Shared state](/guide/going-further/sharing-state.html) walks the whole pattern, from a coordinator's provided API to a member joining the nearest group.
