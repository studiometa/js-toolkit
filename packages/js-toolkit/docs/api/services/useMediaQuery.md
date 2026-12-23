# useMediaQuery

```ts
useMediaQuery(query: string): Service<{ readonly matches: boolean }>
```

The `matchMedia` engine, exposed. One instance per query string.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4dc32fe162b384acc6ee614612cc9df7bb1a73ab99a8d96b7dd12698b4603022","data":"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"}
import { useMediaQuery } from '@studiometa/js-toolkit';

const wide = useMediaQuery('(min-width: 64rem)');

// `props()` answers with no subscription, because asking a MediaQueryList is a read.
if (wide.props().matches) {
  // …
}

const unsubscribe = wide.subscribe(({ matches }) => {
  console.log(matches);
});
```

**Parameters**

- `query` — any media query string.

## `props()` needs no subscription

Asking a `MediaQueryList` whether it matches **is a read**, so this service can answer without starting anything. Emissions are crossings.

That makes it the one service where `props()` outside a subscription is not a compromise.

## Where it is used

`data-mount="media:<query>"` is this service, which is why that strategy is **reversible**: a crossing out unmounts the instance and a crossing back mounts it again.

See [Mount strategies](/guide/going-further/mount-strategies.html).

## See also

- [`usePrefersReducedMotion()`](./usePrefersReducedMotion.html) — the named case
- [`useBreakpoint()`](./useBreakpoint.html) — the named breakpoint set
