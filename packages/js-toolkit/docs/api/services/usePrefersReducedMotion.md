# usePrefersReducedMotion

```ts
usePrefersReducedMotion(): Service<{ readonly matches: boolean }>
```

`(prefers-reduced-motion: reduce)` as a named service.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"8512b9018c466f60bb108eac47d2cee4575c51c612e390a16217c39627022710","data":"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"}
import { Base, usePrefersReducedMotion } from '@studiometa/js-toolkit';

class Carousel extends Base {
  static config = { name: 'Carousel' };

  mounted() {
    return usePrefersReducedMotion().subscribe(({ matches }) => {
      matches ? this.stopAutoplay() : this.startAutoplay();
    });
  }

  startAutoplay() {}
  stopAutoplay() {}
}
```

## Why it is a service and not a read

**The preference changes while the page is open.** A read at load time is a snapshot that goes stale, and the user who turns reduced motion on mid-visit is exactly the user who most wants it honoured.

`props()` answers with no subscription, like every [`useMediaQuery()`](./useMediaQuery.html) instance — so a one-off check is still one line. Subscribe when the component should follow the change.

## Mounting on the preference instead

To decide whether a component exists at all, use the mount strategy:

```html
<div data-component="Parallax" data-mount="media:(prefers-reduced-motion: no-preference)"></div>
```

That strategy is **reversible**, so turning the preference on unmounts the component and turning it off mounts it again. `withMountWhenPrefersMotion` is deleted.
