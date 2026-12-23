# useResize

```ts
useResize(target?: Element): Service<ResizeProps>
```

The size of one element. With no target it is the document element, which reports the viewport.

## Props

```ts
interface ResizeProps {
  readonly width: number;
  readonly height: number;
  readonly ratio: number;
  readonly orientation: 'square' | 'landscape' | 'portrait';
}
```

`breakpoints` and `activeBreakpoints` are removed — [`useBreakpoint()`](./useBreakpoint.html) is their own source now.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"58148f60104eaea14d2f88f3d94336981e94e3ecd0655693e29afcacd36f7a1b","data":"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"}
import { Base, useResize } from '@studiometa/js-toolkit';

class Grid extends Base {
  static config = { name: 'Grid' };

  mounted() {
    return useResize(this.$el).subscribe(({ width, orientation }) => {
      this.$el.classList.toggle('is-narrow', width < 480);
    });
  }
}
```

## A `ResizeObserver` does not see the viewport

It reports the **box of the observed element**, which is what catches a zoom or a scrollbar. For the root element, `clientWidth` and `clientHeight` report the viewport and are decoupled from the observed box — so the viewport service keeps a `resize` listener as well.

That is why `useResize()` with no target and `useResize(someElement)` are not the same kind of measurement, even though they share a props shape.

## `{ immediate: true }` works here

An element has a current size between deliveries.

## Mixin

```js
class Grid extends withResize(Base) {
  resized({ width }) {}
}
```

`withResize` defaults to the page-wide source, as `withScroll` does. Scope it with `{ target: (instance) => instance.$el }`.

## See also

[`useWindowSize()`](./useWindowSize.html) — the named default case.
