# Diagnostics

Everything the framework recovers from is reported on **one** cancelable event, and nothing in core calls `console.warn()` or `console.error()` directly.

## The exports

- [`EVENTS`](./EVENTS.html) — the framework event names
- [`DIAGNOSTICS`](./DIAGNOSTICS.html) — every code
- [`reportDiagnostic(code, message, error, ctx?)`](./reportDiagnostic.html) — report an error
- [`warn(code, message, ctx?)`](./warn.html) — report a warning

From inside a component, `$warn()` and `$error()` fill the component name in.

## The detail

```ts
type ToolkitDiagnosticDetail =
  | {
      readonly severity: 'warning';
      readonly code: ToolkitDiagnosticCode;
      readonly message: string;
      readonly component?: string;
      readonly error?: never;
    }
  | {
      readonly severity: 'error';
      readonly code: ToolkitDiagnosticCode;
      readonly message: string;
      readonly component?: string;
      readonly error: unknown;
    };
```

An **error** detail requires the original caught value; a **warning** carries none. That is a union, not an optional field, so a listener that reads `detail.error` has already narrowed on `severity`.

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

Every diagnostic starts on its relevant connected element, or on `document` when there is none, with `{ bubbles: true, composed: true, cancelable: true }`.

**Dispatch always happens before the default output.** An uncancelled warning calls `console.warn()` once with exactly `[js-toolkit:<code>] <message>`; an uncancelled error calls `reportError(detail.error)` with the original value. `preventDefault()` suppresses **that output only** and changes no framework decision.

## Read next

[Diagnostics](/guide/going-further/handling-diagnostics.html).
