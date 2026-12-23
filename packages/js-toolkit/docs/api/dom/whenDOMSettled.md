# whenDOMSettled

```ts
whenDOMSettled(): Promise<void>
```

The completion boundary for morphing, fetch updates and breakpoint crossings.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5a074619e474be6bc350b4c831ae05c65ebc6557f9e5e9d87558215a93ea05cd","data":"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="}
import { whenDOMSettled } from '@studiometa/js-toolkit';

async function replace(el: Element, html: string) {
  el.innerHTML = html;
  await whenDOMSettled();
  // Every eager component in the new markup has mounted.
}
```

[`swap()`](./swap.html) awaits it for you.

## What it waits for

- it **drains the pending mutation records**;
- it **waits for the reconciliation a registration queued**: [`registerComponent()`](/api/registry/registerComponent.html), [`registerComponents()`](/api/registry/registerComponents.html) and [`registerManifest()`](/api/registry/registerManifest.html) return before the elements declaring their names are reconciled;
- it **follows the mutation chains of eager lifecycle work**, so markup a `mounted()` inserts is covered too;
- it resolves after the eager mounts **and the teardown**.

An **eager lazy** component is covered: the import promise joins the lifecycle-work set for the eager trigger only, so an awaited `swap()` waits for download, registration and mount. A module that has landed, whatever strategy imported it, is registered in a background task that this waits for.

Breakpoint work runs through the background lane, so a crossing's teardown, import and mount work is covered as well.

## A registration's own promise

The three registration calls return a promise that waits for the part of this work **the call started**: its document query, the reconciliation of the elements it found, and their eager mounts and eager imports. `whenDOMSettled()` waits for everything pending in the document, whoever started it — other registrations, mutations, breakpoint crossings. After `await registerManifest(...)`, the call's eager components are mounted; after `await whenDOMSettled()`, every eager component of the page is.

```js
await registerManifest(manifest); // this manifest's eager components
await whenDOMSettled(); // and everything else pending in the document
```

## What it does not wait for

- **visibility, interaction, idle or media conditions.** A component with `data-mount="visible"` has not mounted when this resolves, and that is the point: waiting on a viewport would mean never resolving on a page that is not scrolled.
- **the promises returned by `mounted()`.** An async `mounted()` is the component's own business.

## Where else it appears

- `watchAttributes()` records join the same queue, so a namespaced declaration is covered the way a mount is.
- A [`useMutation()`](/api/services/useMutation.html) subscriber that needs the framework's order rather than the platform's awaits this in its callback.
