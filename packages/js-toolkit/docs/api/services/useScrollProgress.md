# useScrollProgress

```ts
useScrollProgress(target: Element, options?: { offset?: string }): Service<ScrollProgressProps>
```

An element's progress through the viewport as it scrolls.

## Props

```ts
interface ScrollProgressProps {
  readonly startX: number;
  readonly startY: number;
  readonly endX: number;
  readonly endY: number;
  readonly currentX: number;
  readonly currentY: number;
  readonly progressX: number;
  readonly progressY: number;
}
```

`start` and `end` are the scroll positions at which the progress is `0` and `1`; `current` is where the scroller is now.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"760e13318819b040e5d7888c32ab6a60eba9ea202594d25f02c8467f562618a9","data":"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"}
import { Base, useScrollProgress } from '@studiometa/js-toolkit';

class Parallax extends Base {
  static config = { name: 'Parallax' };

  mounted() {
    return useScrollProgress(this.$el).subscribe(({ progressY }) => {
      this.$el.style.setProperty('--progress', String(progressY));
    });
  }
}
```

## The `offset` option

One string holding **two edge pairs**, separated by a `/`:

```
"<target> <viewport> / <target> <viewport>"
```

The first pair is where the progress is `0`, the second where it is `1`. In each pair, the first token is an edge of the **target** and the second an edge of the **viewport**.

The default is:

```js
useScrollProgress(el, { offset: 'start end / end start' });
```

which reads as "0 when the target's start meets the viewport's end, 1 when the target's end meets the viewport's start" — the element travelling the full height of the viewport.

Each token is one of:

| Token                            | Means                            |
| -------------------------------- | -------------------------------- |
| `start`                          | the leading edge                 |
| `center`                         | the middle                       |
| `end`                            | the trailing edge                |
| `50%`                            | a fraction of the box            |
| `120px`                          | an absolute offset from the edge |
| `20vh`, `10vw`, `5vmin`, `5vmax` | a viewport unit                  |
| a number                         | a fraction, as `0.5`             |

A token that parses as nothing falls back to the edge.

The **resolved** offset is part of the service's key, so two callers asking for the same range on the same element share one service.

## Mixin

```js
class Parallax extends withScrollProgress(Base, { offset: 'center end / center start' }) {
  scrolledInView({ progressY }) {}
}
```

The hook is named `scrolledInView`.

## Smoothing a progress value

Progress props carry no frame delta, and [`damp()`](/utils/math.html) takes the elapsed time as a required argument — decay is expressed in time, not in frames. So either take the delta from a [`useRaf()`](./useRaf.html) tick, or use [`smoothTo()`](/utils/motion.html), which owns its own frame subscription and releases it when the value arrives.
