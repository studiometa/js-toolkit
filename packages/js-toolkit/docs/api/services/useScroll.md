# useScroll

```ts
useScroll(target?: Element | Window): Service<ScrollProps>
```

Scroll position, movement and direction for one scroller. With no target it is the document element; `useScroll(document.documentElement)` is the window service.

## Props

```ts
interface ScrollProps {
  readonly x: number;
  readonly y: number;
  readonly deltaX: number;
  readonly deltaY: number;
  readonly maxX: number;
  readonly maxY: number;
  readonly progressX: number;
  readonly progressY: number;
  readonly directionX: -1 | 0 | 1;
  readonly directionY: -1 | 0 | 1;
  readonly isScrolling: boolean;
}
```

Nothing derivable is a field: `lastX` is `x - deltaX`, and `changedX` is `deltaX !== 0`.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"c2f06c38a3e9944fa53a6388df639e2fe447067709652bd0d3db4a8cf24490cb","data":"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"}
import { Base, useScroll } from '@studiometa/js-toolkit';

class Header extends Base {
  static config = { name: 'Header' };

  mounted() {
    return useScroll().subscribe(({ y, directionY }) => {
      this.$el.classList.toggle('is-hidden', directionY > 0 && y > 100);
    });
  }
}
```

A region rather than the page:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"5aac95172bd38e24dedcecd58aa2127ed3044b190f2115655455b94eed428b16","data":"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"}
import { Base, useScroll } from '@studiometa/js-toolkit';

class Panel extends Base {
  static config = { name: 'Panel', refs: ['scroller'] };

  mounted() {
    return useScroll(this.$refs.scroller).subscribe(({ progressY }) => {
      this.$el.style.setProperty('--progress', String(progressY));
    });
  }
}
```

## One `read` per frame

The service **coalesces its scroll events into one `read` per frame**, so a page scrolling at speed measures once per frame rather than once per event.

## Extents are observed, not sampled once

The service watches the scroller **and its element children** with a `ResizeObserver`, plus a `childList` MutationObserver to keep that set correct: `1 + n` observed boxes per scroller, lazy and released with the last subscriber.

That is what keeps `maxY` and `progressY` correct when content is added, removed or resized.

## `{ immediate: true }` works here

A scroller has a current position between deliveries, so the first delivery is honoured. The first props of a run carry **no movement**: the deltas are zero and `directionX`/`directionY` are `0`.

## Mixin

```js
class Header extends withScroll(Base) {
  scrolled({ y, directionY }) {}
}
```

`withScroll` defaults to the page-wide source. A region is `withScroll(Base, { target: (instance) => instance.$refs.scroller })`.

## See also

- [`useWindowScroll()`](./useWindowScroll.html) — the named default case
- [`useScrollProgress()`](./useScrollProgress.html) — an element's progress through the viewport
