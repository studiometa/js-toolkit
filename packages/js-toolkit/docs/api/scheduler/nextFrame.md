# nextFrame

```ts
nextFrame(): Promise<void>
```

Resolves on the next animation frame.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"16557f3373b2e90dbcb89ec6a4d588f3c7a3d0fc5e9b4296848aaaa5a3d7c656","data":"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"}
import { nextFrame } from '@studiometa/js-toolkit';

async function afterOneFrame(el: HTMLElement) {
  el.classList.add('is-entering');
  await nextFrame();
  el.classList.add('is-active');
}
```

## What it is for

Letting the browser see a style before the next one is applied — the two-step every CSS transition needs. `transition()`, `enterTransition()` and `leaveTransition()` are built on exactly this.

## What it is not

It does **not** mean "after paint". rAF callbacks run **before** style, layout and paint, so no phase inside a frame can read post-layout geometry. `afterWrite` is removed for that reason.

To measure after a layout has happened, measure in the `read` phase of the next frame — [`defaultScheduler.read()`](./defaultScheduler.html) or `$read()` — or use a `ResizeObserver`.

For a test that needs several frames, [`frames(count?)`](/api/test/) is the same idea with a count.
