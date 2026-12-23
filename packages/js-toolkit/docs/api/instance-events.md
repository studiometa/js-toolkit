# Instance events

Everything an instance dispatches is a real DOM event, so a plain `addEventListener` hears all of it.

[[toc]]

## Component events

`$emit(name, payload?)` dispatches on `$el`:

| Property     | Value                         |
| ------------ | ----------------------------- |
| `bubbles`    | `true`                        |
| `cancelable` | `true`                        |
| `detail`     | the payload object, or `null` |

Names are typed lower-kebab string literals declared through the props type's `$emits` key. There is no namespace: a component event is `open`, not `js-toolkit:open`.

```js
el.addEventListener('goto', (event) => {
  console.log(event.detail.index);
});
```

## Lifecycle announcements

Every instance announces its own mount and unmount, carrying itself in the payload:

```ts
interface LifecycleEventDetail {
  instance: Base;
}
```

| Event                            | Constant                     | Dispatched from           |
| -------------------------------- | ---------------------------- | ------------------------- |
| `js-toolkit:component:mounted`   | `EVENTS.component.mounted`   | the element — **bubbles** |
| `js-toolkit:component:unmounted` | `EVENTS.component.unmounted` | `document`                |

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"46f7d5f5ab9ee9828791816feaef005bac51879c1991a487993c35ef5ad15c24","data":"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"}
import { EVENTS, type LifecycleEventDetail } from '@studiometa/js-toolkit';

document.addEventListener(EVENTS.component.mounted, (rawEvent) => {
  const event = rawEvent as CustomEvent<LifecycleEventDetail>;
  console.log(`${event.detail.instance.$id} mounted`);
});
```

The unmount event dispatches from `document` because the element can already be detached. That is also what lets one lazy, realm-shared listener serve every [`$watchChildren()`](/api/instance-methods.html#watchchildren) watcher while the document holds nothing but weak references to them — a listener per watcher would make every watching component immortal.

**An instance that is scheduled but not mounted announces nothing.**

## Diagnostics

`js-toolkit:diagnostic` — `EVENTS.diagnostic` — starts on the relevant connected element, or on `document` when there is none, with `{ bubbles: true, composed: true, cancelable: true }`.

`preventDefault()` suppresses the default console output only. See [Diagnostics](/api/diagnostics/).

## Negotiated events

`js-toolkit:dom:update` — `EVENTS.dom.update` — is dispatched by [`domUpdate()`](/api/dom/domUpdate.html), and [`emitExtendable()`](/api/dom/emitExtendable.html) dispatches the name its caller gives.

Both are bubbling and **non-cancelable**: the step is announced, not proposed. Their detail carries a `wrap()` or a `waitUntil()` valid only while the event dispatches.

They have **no `Base` path** and are absent from `$emits`, so the negotiation code and the optional view-transition import stay out of the `Base` graph. Plain DOM code uses the same functions with no instance.

## Private transports

The context request is a bubbling, **module-private** event and is deliberately not part of public `EVENTS`. Framework internals that need a transport use module-local namespaced constants; only what a consumer can usefully listen to is exported.

## The convention, in full

- Public framework events use the deeply frozen `EVENTS` object and the `js-toolkit:` namespace.
- Private framework transports use module-local constants and do not join `EVENTS`.
- Component events use typed lower-kebab string literals from `$emits`.
- A payload is **one object** in `CustomEvent.detail`, or the platform value `null`.
- Diagnostic events are cancelable, so monitoring can suppress the default output only.
