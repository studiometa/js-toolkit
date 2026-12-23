# EVENTS

A deeply frozen object of the events the framework itself dispatches, all namespaced `js-toolkit:`.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3832de98eb13b02a7f1b923cc868222c035d4d3b7013e32ed679f9dde349c5f7","data":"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="}
import { EVENTS } from '@studiometa/js-toolkit';

EVENTS.component.mounted; // 'js-toolkit:component:mounted'
EVENTS.component.unmounted; // 'js-toolkit:component:unmounted'
EVENTS.dom.update; // 'js-toolkit:dom:update'
EVENTS.diagnostic; // 'js-toolkit:diagnostic'
```

## The events

| Constant                     | Name                             | Dispatched from           | Cancelable |
| ---------------------------- | -------------------------------- | ------------------------- | ---------- |
| `EVENTS.component.mounted`   | `js-toolkit:component:mounted`   | the element, **bubbling** | no         |
| `EVENTS.component.unmounted` | `js-toolkit:component:unmounted` | `document`                | no         |
| `EVENTS.dom.update`          | `js-toolkit:dom:update`          | the given node, bubbling  | no         |
| `EVENTS.diagnostic`          | `js-toolkit:diagnostic`          | the element or `document` | **yes**    |

See [Instance events](/api/instance-events.html) for the lifecycle pair, [`domUpdate()`](/api/dom/domUpdate.html) for the update event, and [Diagnostics](./index.html) for the diagnostic.

## The convention

- **Public framework events** use this object and the `js-toolkit:` namespace.
- **Private framework transports** use module-local namespaced constants and **do not join `EVENTS`** — the context request is one.
- **Component events** are typed lower-kebab string literals declared through the props type's `$emits` key. They have no namespace: a component event is `open`, not `js-toolkit:open`.
- A payload is **one object** in `CustomEvent.detail`, or the platform value `null`.
- Diagnostic events are cancelable, so monitoring can suppress the default output only.

Only what a consumer can usefully listen to is exported. That is the whole rule for whether something belongs here.

## Import it on its own

```js twoslash
// @twoslash-cache: {"v":1,"hash":"39cfe8e71879da819cc0deb1077598a736b91b7ab60e685896f704144eee349f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpeAUQBqYgHIAVAMqJeAJRjMoQ1hgA8wADpheR3qTUawWgRAC2WITDBolq9Zp37Dxr6dcWMvawgAV0cYKCU9EAArOABaNAgIVgBrdidBW3tHRECQmihIgG4DL28zN14Q3NDw3kiY+MSUtMQMuzAHJyrgmqKS4wBfAD5izyMfc0sNa2dyv11+0pM5yyCsKGYaCOi4hKTUp2nENY2aPrHeYdGy3ynOAHNIEXZ+bYa95sOHp7QX8+GDOxMqRRJIZApKCANPwEIgQAAFIIAIw4/F4ADNSMxrDAAO4QUjJXgwEiOXhgbHwAB0kLQzHusOQyBAHDAyUh+DQaCwcEQAHo+e8mgcqSIglB2DYYHSqbAiHzmFh2HyJfSfi84HywXJ5FTOdZWCAALpGqgiZggpAATiorAc9zQ+CQADYqHTSPdpXhtRDbewOkgAAxUfj4C3Mfg0ciIK0DU0gQSwPBAuwg3jAcRSHWXDGkGy8ADkAAExRKpXTBbthWktVmFAXCpCcXSkKA6DRhJKwHgYiABgMgA"}
import { EVENTS } from '@studiometa/js-toolkit/EVENTS';
```

The generated subpath keeps the frozen object importable without the root barrel — which matters on a page with no build step, where a barrel import downloads the barrel's whole graph.

## `EVENTS.error` is removed

With **no alias**. `EVENTS.error`, `ToolkitErrorDetail` and `ToolkitErrorStage` are gone; `EVENTS.diagnostic` and the [`DIAGNOSTICS`](./DIAGNOSTICS.html) codes replace them.
