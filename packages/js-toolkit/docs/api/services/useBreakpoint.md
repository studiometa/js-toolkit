# useBreakpoint

```ts
useBreakpoint(): Service<{ readonly name: string }>
```

The active breakpoint name, as a service. It is its **own source** — it is not derived from a resize.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"849a11acfbb081ca1fb8d01184b38b6d57bfebd431b9e2fea29a0bcdd2d92b22","data":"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="}
import { useBreakpoint } from '@studiometa/js-toolkit';

const unsubscribe = useBreakpoint().subscribe(({ name }) => {
  document.documentElement.dataset.breakpoint = name;
});
```

## Why it is not part of the resize service

It is backed by `matchMedia` `change` listeners, so it emits **on crossings** and it reports a change of the reader's font size — which a `ResizeObserver` on a box cannot see.

The values are in `rem`, and in a media query `rem` resolves against the **initial** font size, not against the root element.

`ResizeProps` therefore dropped `breakpoints` and `activeBreakpoints`: they were a different measurement wearing the same shape.

## The named set

See [Breakpoints](/api/dom/breakpoints.html) for `BREAKPOINTS`, `getBreakpoints()` and `setBreakpoints()`.

`setBreakpoints()` replaces the set and emits at once. The `MediaQueryList` objects are built once, and the active name is memoised for the length of one task — `setBreakpoints()` and the `change` handler of a running service clear that memo immediately.

## Who else uses it

- Every responsive **option** resolves through the same active-name read, but a `matchMedia` subscription only opens for a component that declares [`option<Name>Changed()`](/api/methods-hooks-options.html).
- Connected elements with a scoped `data-component` declaration share **one** reference-counted subscription to this service. A page with plain declarations opens none.

The breakpoint service is part of the core graph on every page. What it costs is a subscription, and a page that asks for nothing opens none.

## `{ immediate: true }` works here

There is always a current breakpoint.
