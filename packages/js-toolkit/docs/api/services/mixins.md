# Service mixins

A mixin binds one subscription per mount cycle, under the **one method name the service owns**.

| Mixin                | Hook             | Service                                           |
| -------------------- | ---------------- | ------------------------------------------------- |
| `withRaf`            | `ticked`         | [`useRaf()`](./useRaf.html)                       |
| `withScroll`         | `scrolled`       | [`useScroll()`](./useScroll.html)                 |
| `withResize`         | `resized`        | [`useResize()`](./useResize.html)                 |
| `withPointer`        | `moved`          | [`usePointer()`](./usePointer.html)               |
| `withDrag`           | `dragged`        | [`useDrag()`](./useDrag.html)                     |
| `withKey`            | `keyed`          | [`useKey()`](./useKey.html)                       |
| `withInView`         | `intersected`    | [`useInView()`](./useInView.html)                 |
| `withMutation`       | `mutated`        | [`useMutation()`](./useMutation.html)             |
| `withScrollProgress` | `scrolledInView` | [`useScrollProgress()`](./useScrollProgress.html) |

[[toc]]

## Two call forms

```ts
withScroll(BaseClass, options?)   // a mixin
withScroll(options?)              // a class decorator
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e012d12a0a2aa2d10b51eedd8bb4b6057939803b937f279ea7fce5ea6dc403a2","data":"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"}
import { Base, withScroll } from '@studiometa/js-toolkit';

class Header extends withScroll(Base) {
  static config = { name: 'Header' };

  scrolled({ y, directionY }) {
    this.$el.classList.toggle('is-hidden', directionY > 0 && y > 100);
  }
}
```

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"3e0fe342789e92b8fa30e81fec695cbbc0b37e68e7012dfe7afd67c01237a033","data":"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"}
import { Base, component, withScroll } from '@studiometa/js-toolkit';

@component({ name: 'Header' })
@withScroll()
class Header extends Base {
  scrolled() {}
}
```

**The mixin is the primitive**, because it needs no build step. The decorator is sugar over it.

## Stacking

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e688771335982a9c6c6c5cb390d0f1597b0f6aac3ee60c81fe5e74a4f7345d55","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDyhMCtXgAdya+AASswAGaIXgAZTIRHY/BgAFl2LRjpIodCABJ1HK8ABkCKRKJgeOYiiWcEkpmoKJyMCgDOMFF4RAg7CgHIgACNyjBbmYLOE7KDwbinC43Hh4W1+XB+KR2PyfAADNBMlmMbga3i1Q3eXjQ0jMSw+VSkZGo022OQ3fC8SwQNrRAQYQQwRJbVLpTLZPJUApFOClCrVWr1RrNVodLqW3r9QbDErW23wEqWTHHODxAqWVjjSYgaazRAARgArItlqskAB2P07PYeMGraVHE6Ic4gS7XW5kJA156vHB4T7DrY/DwsDhcPj8CLAjuQ+DsABeMDhiJtFIxWLAOI324JECJpL3mapNPg9JApFPLLZHIAoktLdE+YLhWhRVYNgSmuELPjKrjuCACpKiqaqak+cBbrq+r2qQjqXC6boevwXpLPEvBeD4sptF+MSflE9jsCIqxETA0LMG0rD2NsuzNEk/pIBkWTHMGBCFMUZSVDUdQNE0LTtJ03TJoEqYjBmFJwNmuZAgWaBFiWUzbAwiAAEybFk9ZrFWfYsW2IAgWB3bvH2A7mkO9x6WO1BvJOxDTtQs79n4IhqNcrBCLQTjltpja1gZYArEZAAcLasXgvnmv5zCBVZSA6RcVx2XcSAAGxOZgE4fG55AzvQvwLgCIEwpIh4sgAwt5kgFTAEDQg4MAcqBiFnoSJJkvuqK3lAtIPghSGsiAxhTYwBwNcIcK1VAc3+E1byte1nXPuel79Te1LDfeDJjduE1TXyWDaiuAD8cKMAKQq3H114HspADyF1dECkhcjyHIHJIByGNoxh9V1SHbU95KDftI1Hc+p3GHwAA+vDurA0LHCy3ALZi9WNYty10s160HJt3WUr1V5Q5SMOHY+8NsuyvC4hDVMDTTd50vE3NTbwjAANSVrwxWsBAzBQNw5iAbY9hVdC4Fyh40HKqq6q8FqOpQHqBpGjRprmpavDyXa0IOjATqYe69g4d6vrUBxKCBjx+T8eGglRiJsbiQmUnMH0MlDHJ1OKTmR75oWxYTJpMzaXM6XhZFTaxWZctONk7zx7ZNzZbpADM+UuUVXyldpIDzv8fAWeTq04CTEjGDNEiE3CxNtaTwsfddt33X+kPs4exzvZdX0fjApF/RIAMGJowOI7wKNo3RmMSzjtB48INctW3Ehk+DlO7RSQ2w/T5MI3zgvC0Eovi5LYpAbLUqWc4EHyoqKtwerx3IQaptoebGGuitp6W2BETTEVInIciHoqLGlovRRizEZisTtskNInEna5BdmGCMQloyiTjBJRMPQ/YpkDumYOSkw6qXUlHMsWkRynD7EsCKDZjLJ1LlXJCadMZpQyoOHOudKwF0KgQYq3wypzj+IuXwwh2oyDkPQOIyhp5GF4HoQGM8TBS3FPYA4CtIKERkf4OQQQQjLnCJED0sRFD5nYmgx23FMEhldjgj2MYxLxkkkmEhAc0waToTHEclZKx1hYUZfSplS56NSrpPhWVhyIHWDpYR7xRHFw8hIsuWAZ5kEwHwBKbAArxGXGADGKQ4TAHMLwapvAwAWh3EbNAqoIoAG5zCPCCvQqsOkFgJ1YTldheASllO4T2XOcTs4JKeC8ZyIipwlQyaXRg2StC5IwHwOplo4StGaSkTpgSqzrCYYZDYgyPCbMOI4944z+yZUmQ5U4KTXLpJoJkxgSZCAS14AUpKtB4hfy1sAXg3h2ApAKLwR4FSqk1JBWCtAcJqQYDaWAR42NOTcigPsislYco3OYYnRAzZ7atlLgC0Z7wwpZ3smlJ5Rd3KvKWVga4SYyB8FhQUBFYAMBYu0pWRseKTmIAGcSuKHwYCgoKOSpAlK7nUu6bStJ9LPLvJ6J8/Jfkinan4MyQFvBYBMWYBCqFYAal6pgAazlSL2lop+pi6O2Koq9Pxf0s5jJtUsilYSiZcrkkzOas8pVbymUGx6Kys1FreCIp5SOOYMU+lGTCpEvA+rkieqJVSnOwTHilmXLAPA0sJRAvbnLDknDtwQv1mEXgAByAAAp4ohyRIzCXcWgatyLzCCFkT8gKCiFBKElJ2GEjAy0wEbqobgfBKkmsacwLVgIylqN4ECi5cJq09uStWiFHaZ0AsYEC9l9hUXLseOYaFWqdX7vDckCFU7T0oqcN4pAoBrGIQiHgSoIBHiPCAA"}
import { Base, withRaf, withResize } from '@studiometa/js-toolkit';

class Parallax extends withRaf(withResize(Base)) {
  static config = { name: 'Parallax' };

  resized({ height }) {}

  ticked({ delta }) {}
}
```

`$services` keys accumulate through the intersection, so `$services.ticked` and `$services.resized` both complete.

## Options

```ts
interface ServiceMixinOptions<Target, Host = Base> {
  target?: (instance: Host) => Target;
  manual?: boolean;
  immediate?: boolean;
}
```

**The options of a mixin are not the options of the service.** `target`, `manual` and `immediate` describe the subscription; they are removed before the `use*()` call and they are absent from its options type. A service's own options go in the same object and are forwarded:

```js
withDrag(Base, { axis: 'x', inertia: false, immediate: true, manual: true });
```

### `target`

```js
withScroll(Base, { target: (instance) => instance.$refs.scroller });
```

A resolver that comes back with `undefined` or `null` reports `service.missing-target` and starts **no** subscription — because a renamed ref arrives here as nothing, and a service with a default target would otherwise observe the wrong thing and look like it worked.

A service whose **own** default target is nothing, like `withRaf`, is untouched: that is its contract, and only a caller's resolver can be wrong about it.

::: warning The resolver is typed against the host as declared
A mixin is applied while the extends clause of its class is still being evaluated, so `withDrag(Base, …)` types its resolver against `Base`. A component reaching further names the shape it needs — `(instance as Base & { readonly target: HTMLElement }).target` — which is an assertion rather than a check. v3 wrote the same line as an `@ts-expect-error`. That is why core checks the result at runtime.
:::

### `manual`

Declares the hook without running it, and `$services.<hook>` becomes the switch:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3c9539c5761bd3c284afb45c1df5c18b6d7e9495e0b4e7f0895157c2fe86c714","data":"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"}
import { Base, withRaf } from '@studiometa/js-toolkit';

class SliderItem extends withRaf(Base, { manual: true }) {
  static config = { name: 'SliderItem' };

  ticked({ delta }) {}

  onSelected() {
    this.$services.ticked.start();
  }

  onSettled() {
    this.$services.ticked.stop();
  }
}
```

Each handle is a [`Toggle`](./toggle.html): `start()` is idempotent and `stop()` is safe to repeat.

### `immediate`

Asks for the first delivery at subscribe time. `withInView` defaults it to `true`.

## It never occupies a lifecycle hook

`mounted()` and `unmounted()` belong to the component author, so **nothing has to be chained**. A class that mixes a service in and writes its own `mounted()` without `super.mounted()` still subscribes: the framework's own `$mount()`/`$unmount()` pair carries the subscription.

- The subscription starts **once the whole of `mounted()` has run** — including an `immediate` first delivery, which therefore reaches a component that is fully set up.
- It is released **before `unmounted()`**, exactly where the mount cleanup used to release it.
- `$unmount()` releases unconditionally, so a manual subscription started outside a mount cycle is released too.

::: tip A userland mixin still chains
The rule is about what the mixin **overrides**, not who wrote it. A mixin that puts its work in `mounted()` needs its subclasses to call `super.mounted()` — and the way not to need that is to override `$mount()`. See [`createServiceMixin()`](./createServiceMixin.html).
:::

## One hook per class, and that is the limit

A mixin binds one subscription, under one name, for each mount cycle. There is **no `hook` option**.

A component whose subscriptions are **one per markup declaration** — one per attribute, with its own modifiers and its own threshold, known only when the element is read — has no method to name and no fixed count. It subscribes itself:

```js
mounted() {
  return useScroll(this.$refs.panel).subscribe((props) => {});
}
```

`on<Event>` has the same shape: a handler name belongs to the class, while a set of events can be data. Both sugars are keyed on a name a class declares, and both leave the same escape open — bind it yourself, own the cleanup.

Neither limit is about a build step: `withRaf(Base)` is an ordinary call, and the name is fixed by how the class is written.
