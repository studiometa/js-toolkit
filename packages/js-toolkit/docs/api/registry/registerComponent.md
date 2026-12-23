# registerComponent

```ts
registerComponent(ComponentClass: BaseConstructor): Promise<void>
```

Registers a component and its merged family. The elements that declare it are found and reconciled afterwards, in the background lane: await the returned promise when code needs them in place.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"adc53b88e7b35f1520a3e0a8ebf2c58cb01bedea44b580bfa1a856cc6ff70ce6","data":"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"}
import { Base, registerComponent } from '@studiometa/js-toolkit';

class Slider extends Base {
  static config = { name: 'Slider' };
}

registerComponent(Slider);
```

**Parameters**

- `ComponentClass` — a class extending `Base`, with a `config.name`.

**Return value**

- `Promise<void>`, which resolves when the work this call started has ended: the document query, the reconciliation of each element it found, and the eager mounts that started. It never rejects. It is a registration, not an instantiation: the elements that match get their instances through the ordinary pipeline, and there is no list of instances to hand back. Use [`getInstances()`](./getInstances.html) if you need them.

Most calls do not wait, and need not: the components mount on their own. A project that lints with `no-floating-promises` marks such a call with `void registerComponent(Slider)`.

## The page is reconciled after the call returns

The name is in the registry when the call returns; the elements that declare it are not reconciled yet. One background task queries the document for them, and each element it finds is reconciled in a background task of its own, inside the scheduler's 5 ms slices. A page with many components therefore does not reconcile all of them in the task that registers them — often the evaluation of the app module.

- An element removed before its turn is skipped.
- An element inserted or changed meanwhile is reconciled once, from its final declaration.
- Registrations made before the queued query runs join it, so a module that calls `registerComponent()` once per class still queries the document once.
- The returned promise waits for the query and every reconciliation, and for the eager mounts they start.

```js
import { getInstances, registerComponent } from '@studiometa/js-toolkit';

await registerComponent(Slider);
getInstances('Slider'); // every eager Slider of the page, mounted
```

## What the returned promise waits for

The promise covers **this call's own work**, nothing more:

- the query of the document and the reconciliation of each element it found — an element removed before its turn is skipped, and the promise still resolves;
- the **eager** mounts of the names this call registered, its family included;
- for an eager lazy child of the family, the import, the registration of the module and the mount. See [`registerManifest()`](./registerManifest.html#the-returned-promise).

It does **not** wait for:

- a conditional strategy — `visible`, `in-view`, `idle`, `interaction`, `interaction:page`, `media:`, set by the class or by `data-mount`. The strategy is set up, and the promise resolves without it, so it resolves even if the condition never holds;
- the work of another registration call, nor elements inserted after the call: the mutation observer handles those, and [`whenDOMSettled()`](/api/dom/whenDOMSettled.html) waits for them;
- the promises returned by `mounted()`.

A call that adds nothing new — a class already registered — resolves at once. A call made before the queued query runs joins it, and its promise resolves when the reconciliations of that query have ended; it never waits for the pairs of a name another call registered.

**It never rejects.** A component whose mount throws is reported as before, with a `component.mount-failed` diagnostic, and the promise resolves. [`resetRegistry()`](/api/test/) resolves the promises still pending.

## It registers the family too

`config.components` is walked in one loop, so one call covers a whole tree:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"00c69a96a9339bb4200124172682d7148c3d1a50530f2f3b3bedd22bdf19356e","data":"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"}
import { Base, registerComponent } from '@studiometa/js-toolkit';

class AccordionItem extends Base {
  static config = { name: 'AccordionItem' };
}

class Accordion extends Base {
  static config = {
    name: 'Accordion',
    components: { AccordionItem },
  };
}

// Registers both.
registerComponent(Accordion);
```

A thunk in `config.components` is **deferred** rather than resolved, and becomes a lazy entry of the same registry under its key. See [Autoloading](/guide/going-further/autoloading.html).

## The name comes from the merged config

Like the instance's `$id` and the instance-map key it publishes itself under. A subclass that extends a component with extra config and forgets to rename therefore **collides** with the name it inherited, rather than registering under `undefined`.

## One name, one entry

As with `customElements.define()`. A second registration under a name already taken gives a `registry.conflict` warning and is ignored.

The exception is a lazy child declared by several parents: that is the normal case, and it is **first wins, quietly**. A token two components genuinely claim is caught by the class-name check when the import lands.

## Registering a class you cannot edit

Do it in expression position:

```js
registerComponent(
  class extends Vendor {
    static config = { name: 'CompactVendor', options: { compact: Boolean } };
  },
);
```

## What it does not do

- **It does not construct anything itself.** The registry does, when the DOM and the mount strategy agree.
- **It does not take a name or a selector.** `config.name` is the only name, and arbitrary selectors are removed.
- **It does not take a promise or a thunk.** Use [`registerManifest()`](./registerManifest.html) for a lazy entry.
- **It has no inverse on a page.** `resetRegistry()` exists for tests only — see [`/test`](/api/test/).

## `@component`

The decorator writes `static config` and calls this function in one step:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"dd87ce9a264881b1f3d2673cc002179b049af54dac0c2f37fe347b39bb2d615f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8ABmbTAty6YFC4Ui0UY/AigPYKUQDhgAGF4YjuMiZHJ6HFlBJ0WBWqQ2rdbMZGEQ2G0YMjpBRQtF5MjUX44AARGBw0jMWqkIk0egyYx8HTGXhECDsKDmKw2OyQmzQhhUFxuPAAZR6vFWPjhUKi9jhYARKV4zEUvFIMBS7FaZF13l8wl4AHdvBCmrx7bxYAjIlBEltUulMtk8lQCkU4KUKtVavVGs1Wh0upYesw+oFBsMSrAeXzbHASgblUb4gVLKxxpMQNNZogAIwAVkWy1W8xDOz2HjLESNTmy73OIEu11uZCQreerxweE+U62Pw8LA4XD4/ZVsIxSJRRLNWN4ONiigJqiJJLJ/Mp1NYtPpjJNQrQrPZXML/MF8hFYolUplOVwkVLdBzVVx3BAbV7D1JUB2iJkzQtK0bTtB1SCdfV2XdT0fXsX1/WOGAgySUMkAyLJjkjAhCmKMpKhqOoGiaFp2k6bpen6XMRgLWwi1IEtQOiSs0GrWspm2BhEAANlHJYwBWNYHm7XYpLHMJy2iIciKQAAmC4rl5Sd7ibWdqDeBdiCXagVxARgsE0HA7AwPgDgPRF4jAZgM2REljhSJwGykgB2fSsg7JTNmoGZVLwLyM20k5EDC8cjLuacAGYzMwecPis8hl3oJgHK0MhMFcwld3iG1ATgAB+Xy0FIfzkDGXgAB9eBBQjA0CySkAADgG9sFM7RAou2WKPBqhAjiSlLDJudLkqeF5zNygh8u+Iq+2wzUOFgAr6365smzC+TFKQaSVN7KCDus4ckAygyJ2W6TsosvKvkKtS13+TdsIOE88TPFFDG0Xg9AOcGTCAhV7AOJx1UgrwsNdQIyBCISYhBhJSLScjwyo/JaNjeiEyY5NWLTDisy4oYRnE46Ziks7gpGy7xputTEbm95nrHRbjL00y6zhWA8HlWx7GAFEnw0+D7EeIFNEsXgAHIAAFU3YjNknjRikyadWAG5zHMTXscYWX4rpDX9plMh1cZGbkWQdXInodW2sebhzEEV0HcO3EFCUFFeGAR4nD15gkFAU84HBPA0AQR5HiAA"}
import { Base, component } from '@studiometa/js-toolkit';

@component({ name: 'Slider', refs: ['next'] })
class Slider extends Base {}
```

See [`@component`](/api/decorators/component.html).
