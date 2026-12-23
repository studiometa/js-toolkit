# Diagnostics

Everything the framework recovers from is reported on **one** cancelable event, and nothing in core calls `console.warn()` or `console.error()` directly.

[[toc]]

## The protocol

`EVENTS.diagnostic` is `'js-toolkit:diagnostic'`. It carries a `ToolkitDiagnosticDetail`:

| Field       | Type                    | Notes                                             |
| ----------- | ----------------------- | ------------------------------------------------- |
| `severity`  | `'warning' \| 'error'`  |                                                   |
| `code`      | `ToolkitDiagnosticCode` | a namespaced string from `DIAGNOSTICS`            |
| `message`   | `string`                |                                                   |
| `component` | `string \| undefined`   | the reporting component's name, when there is one |
| `error`     | `unknown`               | **required** for `error`, absent for `warning`    |

Every diagnostic starts on its relevant connected element, or on `document` when there is none, and is dispatched with `{ bubbles: true, composed: true, cancelable: true }`.

## Listening

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"de1e066064ed0245833df4fbfcef0ff15d3d4b957d6e771f675b38f47d0a61ba","data":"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="}
import { DIAGNOSTICS, EVENTS, type ToolkitDiagnosticDetail } from '@studiometa/js-toolkit';

declare function monitor(code: string, detail: ToolkitDiagnosticDetail): void;
// ---cut---
document.addEventListener(EVENTS.diagnostic, (rawEvent) => {
  const event = rawEvent as CustomEvent<ToolkitDiagnosticDetail>;
  monitor(event.detail.code, event.detail);

  if (event.detail.code === DIAGNOSTICS.responsive.unknownBreakpoint) {
    event.preventDefault();
  }
});
```

**Dispatch always happens before the default output.**

- An uncancelled **warning** calls `console.warn()` once with exactly `[js-toolkit:<code>] <message>`.
- An uncancelled **error** calls `reportError(detail.error)` with the original value.
- `preventDefault()` suppresses that output **only**. It changes no framework decision.

## The codes

`DIAGNOSTICS` is a deeply frozen object, and `ToolkitDiagnosticCode` is the exact union of its strings:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"684a1ce50d29d9c878678b9742ce311e8176f7265c30a62751e114b774517e5d","data":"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"}
import { DIAGNOSTICS } from '@studiometa/js-toolkit';

DIAGNOSTICS.component.loadFailed; // 'component.load-failed'
DIAGNOSTICS.callback.serviceFailed; // 'callback.service-failed'
DIAGNOSTICS.protocol.lateRegistration; // 'protocol.late-registration'
```

See the [full list](/api/diagnostics/DIAGNOSTICS.html).

## Report once, or report and continue

| Behaviour                 | Cases                                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reported exactly once** | recovered load, mount, invalid-strategy and `Base` lifecycle failures                                                                                     |
| **Report and continue**   | isolated signal, context subscription and teardown, attribute watcher, service, scheduler tick and task, DOM-update runner and extendable-event callbacks |
| **Thrown or rejected**    | decorator and manifest-adapter misuse, shared-runtime incompatibility, service startup rollback, caller-owned teardown, `viewTransition()` and `swap()`   |

A scheduled task also **rejects its own promise** with the same value. Direct, caller-owned failures stay throws: they are the caller's to handle, not a channel's.

Warning deduplication is stored in a revisioned shared-runtime slot, keyed by weak owner plus a misuse key, so it works across independently evaluated copies of the package without retaining instances, elements, declarations, runners or manifest inputs.

## Reporting your own

`warn()` and `reportDiagnostic()` are public, and a consumer code is any `'<namespace>.<name>'` string:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"b272ba1f1a6fc58bc3544da86e3397670ccab579c0ba5ef3a85479099d127c13","data":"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"}
import { reportDiagnostic, warn } from '@studiometa/js-toolkit';

warn('carousel.no-slides', 'A Carousel with no slide does nothing.', { component: 'Carousel' });

try {
  JSON.parse('{');
} catch (error) {
  reportDiagnostic('carousel.bad-config', 'The config attribute is not valid JSON.', error);
}
```

From inside a component, `$warn()` and `$error()` fill the component name in for you:

```js
this.$warn('carousel.no-slides', 'A Carousel with no slide does nothing.');
```

## What was removed

`EVENTS.error`, `ToolkitErrorDetail` and `ToolkitErrorStage` are removed with **no alias**. `DIAGNOSTICS`, `ToolkitDiagnosticSeverity`, `ToolkitDiagnosticCode` and `ToolkitDiagnosticDetail` replace them.

## In tests

Asserting on `console.warn` cannot see the code, the severity or the reporting component, and it passes for the wrong diagnostic. [`captureDiagnostics()`](/api/test/) reads the channel instead — and cancelling each event as it arrives is the same act that silences the console, so collecting and silencing are one step:

```js
import { captureDiagnostics } from '@studiometa/js-toolkit/test';

const diagnostics = captureDiagnostics();
// … exercise the component
expect(diagnostics.codes).toContain('ref.mismatch');
diagnostics.stop();
```
