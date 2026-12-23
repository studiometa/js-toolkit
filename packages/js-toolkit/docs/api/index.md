# Base class

Every component extends `Base`. It carries the element, the live views over its markup, the lifecycle, the event conventions and the scheduling handles — and nothing else. `Base` knows nothing about services, view transitions or storage.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"8236f1f9a006c6b6a734b7ee2c84b31864bd3b8591483051ff85b8454a8d3b04","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAYTCNki0Sc01miAArJssstVvMtjNdgwPEDwqCGEcTogAEwXK6kG53JAANmerxweE+ZG+9CYbE4PF8/wOMjk9DiygMmm0vD0B0M2jMFnCdgch2crncnm8LP8ciCIX4wIiURinMUcESSLSSAyWWOeSoBSKcFKFWqtXqjWarQ6XUsPWYfUCg2GowmU22qIA7Pi4WAVmtELDtij9hInNl3gHLtdbrS8esKdQ3tTiLStj8PIwsLyyJg+OiQer4iqwAAzdgpRC8YDmXhN3hgZhOuutUjHFIAbnMj3BPqQAA5h4t4SHSUidnsPBXqylo8d3gBmAkJkkPVOYKkfTPkbP03P5rSFjB8Vvt3id7uDmaogCMpzXgeDG2nEY8l8lMffIHjRKJvcKaTP+0DvCAVg2OKwASrwjy8JWmiWLwADkAAC9qdN0ySWjUdQNE0qF9mA5h/AqJZqtEHIKEocENmATbTGg7D8KEVY1vy9aNs2351qhlGYqhFA8Y8JEDlQTrJEgoCxGAcBdGAeCVCAjyPEAA==="}
import { Base } from '@studiometa/js-toolkit';

class Component extends Base {
  static config = {
    name: 'Component',
  };
}
```

## Sections

- [Configuration](/api/configuration.html) — `static config` and how it merges
- [Lifecycle hooks](/api/methods-hooks-lifecycle.html) — `mounted()` and `unmounted()`
- [Options hooks](/api/methods-hooks-options.html) — `option<Name>Changed()`
- [Events hooks](/api/methods-hooks-events.html) — `on<Event>`, `on<Ref><Event>`, `on<Child><Event>`, `onWindow<Event>`, `onDocument<Event>`
- [Services hooks](/api/methods-hooks-services.html) — `ticked()`, `scrolled()`, `resized()` and the rest
- [Instance properties](/api/instance-properties.html) — `$el`, `$id`, `$refs`, `$options`, `$config`, `$isMounted`
- [Instance methods](/api/instance-methods.html) — `$mount()`, `$emit()`, `$query()`, `$provide()`, `$read()` and the rest
- [Instance events](/api/instance-events.html) — what an instance dispatches

## The constructor

```ts
new Base(el: HTMLElement)
```

**Do not call it.** The registry is the only code that constructs an instance, and an instance built by hand is not in the element's instance map, so nothing finds it and nothing unmounts it.

A component's own constructor is a legitimate place for field initializers, and two registrations belong there because they are **instance-scoped** rather than unmount-scoped:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"58586394b5cc2c1d8220378349a88c4dd711a7c71afeaa314aef2f7c90468510","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjAGwEM44ACAZWYEtY5KnDStSDRADYqzGGADmafEmnUx8mBJC8BZSiH5hciAAxVG+Ma0Y1yUgL4V02YwWJ6qNengAUrfuwAlJws7FwAQuwwADwAKpx0NGBQEVEACqQQWFwAvJyRcDAZWXAAfAA6YHwAtlgQ4vlR+lAQjAiIILH4MCFsHAkkpBghELUQRmBoCfRyKQB0+qLy7cjIBnxgANb6+Gho2YgA9IcAVnAAtGgQEMybfGhzIgCuUHyjmqxzsESHrFh8hxAAF0gcJROIkAAmACMMjkimUiAALJ51Jo8AVcDINsYzCALFYbHpEDDHM4cHhCINFolfFhMjhxBhgjpBHNGOMAGZ8eSITjASqcIWcMCsaowPkiUgbeQAbkFwo5YwmaDgfOA9nlYHs+hEYgkAGYAOxwhRKFSo0gaLQcsDc+T6QzGWH4yykay2JAATjJ1BclPcQmotI6PnpWTImGCovFkrQ0oUuvBEiRAA5TQikCi1Fb0R0Y1j1kYkC6Ce6iXZISZfZgKR0qR5g95Q+HGVGRsq5Kr1TqwfqVNnZGbEdC8eDrUxRnUVQhscXEKW3R7iQbJDX/fXAzTmyAwwzI8yePw2X8+HynltIAB3MBJ/sLg0GjPmxBPnMTjqnx04rPmJcVqF1zrNxqU8ENd3FJRoGCTFokxYpslKOYABJwyIXRogvTZrzAUofE2GAMD5ABhcYvDQABpQjMMvCAb1KChOCIfwnglTgsJwwJz1om9mladoQGKdDYE4VgmJYnpBgAI1YNAak4K4FO6Tg4CeKT4xgHpOXqUSuGYcZ5F0pSehgWRxUmTh+BIOA5kqLoeiMMR4CmNDdFITgrw2GzKjs5TXMEFT7i4cZjISMyu0YyAphCpQemqCALymRgMBYGBGLgCBOHuUSwDgK8yDgSolEyJ55HwAYyGGC94sSnKoE4GrJjmTgADkICUGVOFIUyYCiLhst60hmCI0SO2nLtKivQhCk4WBQndOSQr4LhPKUKB3RvTgCJgbJOH8zrEr4ZgstVMKYHMqZ5AgeAFj7CEFyRQd4RfdN3zzEBUMyYTCydX9XUJT0HyA1wGyDcjJ1yqZiLQWgSLIxIqIwGjsLo3C73u6EAFY3yHTNX0tD8QGh2hv3nbMy2XStIWBgNQKbLQ9wjJlgiulrEj5HxghyUomIgAR0YkaFJDxXGX1Ucd3tZ2k52Mcn/0ByEfScP1gNB7cGdbA8WWPMg5nuc61U4Yj8CO9a5FI5hZBsN4wDgqI7cKBCylKAWS1THHnsRTGCfe/XqlnItjG9/7ywVmnNzp8HQ0gwgoBg+34IZMoUKvWSLGN03utt2DE5KUo8ILOME3kRjGH8ZgZMYTY4AAfj5AB1NP8Az5gzbAYjy8r6uHZiXPEJ5gAfdjkhgbkjDjkiTdbrOLatxbs4T9Ik/zzgfAAamhThA301g474to8AAJU0J5SDAUarLSzgABEAHkAFlznqQQYHqjlLZga2QogTkGoSyZX6zXgIwWYrBJjeTAJUAAgipeMnVqhN3gJwAABrae0cwCzIOajA0I/R/AZQaogrgqkpK4MKDZV2C4vSqFFiObMEstDIVTmgdOU826kyDn+AGxIsb2FBPiaArgyFHjctMJIKRGgzQFOfWBsk+CMBGHaHknA8jABFGKNiAByVkZBNGlynOMLshsNScE1D5GRxxWowEGF1HqUQoDNXCO1cqrweirXKrFM6F1bIyNPCopSy0UL+RgD4YmjE1FS3oBzLmPMTH2ECFqIUftcgBJskwpuLc24+G0TrUgABJGg1RNEJMqL2EAkFWBIFAIkOQcAbZ4DOCAew9ggA"}
import { Base, createContext } from '@studiometa/js-toolkit';

const Ctx = createContext('ctx');
// ---cut---
class Slider extends Base {
  static config = { name: 'Slider', components: {} };

  // Never released. Both die with the element.
  api = this.$provide(Ctx, { goNext: () => {} });
  items = this.$watchChildren('SliderItem');
}
```

## Fixed properties

`$el`, `$id`, `$options` and `$refs` are **fixed properties of the instance**, not fields it happens to hold. They are defined non-writable in the constructor, so an assignment throws in a module rather than replacing what every other part of the framework reads.

`readonly` states it for a reader with a build step; the property descriptor states it for everyone else. They stay enumerable, so an instance still reads as one.

## The typed surface

`Base` takes an optional props type with four optional keys — `$el`, `$refs`, `$options` and `$emits`. See [TypeScript](/guide/going-further/typing-components.html).

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"99fc40b9c6e77c8061d592bf1791a8270cf2159c55dae4d708fc2e406396a39d","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base<{
  $refs: { next: HTMLButtonElement };
  $options: { speed: number };
  $emits: { goto: { index: number }; stop: void };
}> {
  static config = {
    name: 'Slider',
    refs: ['next'],
    options: { speed: { type: Number, default: 1 } },
  };
}
```
