# warn

```ts
warn(
  code: ToolkitDiagnosticCode,
  message: string,
  context?: { component?: string; target?: Element },
): CustomEvent<ToolkitDiagnosticDetail>
```

Reports a **warning** on the diagnostic channel. A warning carries no error value — that is the difference from [`reportDiagnostic()`](./reportDiagnostic.html), and it is a union in the type rather than an optional field.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"08022dff6dea1d421a15e2ca44aaf6abd327615be09a7812534e0d0ab40cedad","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAO7NSYRiOgxEvACoQIrANbs0AEU4BzSHHEiAwsoq8AtvDjMjK3mdLswRm8F5LbWSRgwNBs0OWc0XgBfAH5VQydTcytgujRuVQtBMwhbAFESYIAeDS1dA2Mk9hF9GDD2VgA+AB0wdn8IUkjZeUoQKAgRBEQQACUYAK7eZhk5Ns9eSV40fBheKEqIM2rffGYwMBhWADpW1oBBX1yAw+DeUgnOtDhl/FIIQSN8XlbgAAEOGBtD8wAAhLgwY4AEh6UlaUVaNmk+Gq334DVYLw8vD0Lwg0ikYGY9la+ygvCOMHswWO6hRWJeKzW/E6tgEnSusBkem+kBxYDM+xEazQEHujymXF4gBQCaatWzQQSsGAAWmVJFYvFWrBwpBsHJmIlYXBeyNROJekEiMwABuC4DAbcc+mEjMNkMgQIDtH18Gg0Fg4IgAPTBgBWcBVorKemOZkEG1ydWYx1gRGDzCw7GDG0SW3McGDsOOftsrBAAF0K1RBV0kABOKjKzwrJAAFioYVIETwsL6gNwiAADFQRHtSMwxGQG1EKOhsIOCMRp520kw2JweLN5IplKpSjo9AkTPnqlZYDZ7HBHM5VG4PF5eD4/DcgiFluE6tE4rxj1VLJIND0BkvBZDk+SFGgJSaIeFR5tsNTJg0LRtB0Ux9lQAxDHg4yTNa27zEYixSEy6ybAhuz7IcJxnGAlwvoEdwPHhjJvB8Xwgv83ogvakIwnMIIImASIomOAgYliUi4osBK8ESJJEmA5KUtSaC0mo9IWq8zKsuypCcms0g8nJYoeIKogimKzFPNMLyysw8qKsqaowBqWpHLq+r6YaxrXjIonfOwloQPhdoQk6LpOO6nrer6/qBiG4aRtGsFxmgCYSPYYSpq5GZZjm5EFkWcwlmgZaVtWIC1gwiBtgAHE2QRGK2tWdp+NUgBhXoeIOABMo7jpONDkMOs7zjgeCECQ5CrvQTBYO8uqYHwf6ngBqT0McDG3GgP73gsAA+vDCLA6KHFAfTVUgACMACs12NS2+ANm13Z1Hg21vv2PVIAAzANchDdOiC9VElVKLAeDtHhT4EdEAjvGyADkfzxomWXMElUYweUSMANy0bCjBIyIcgfA6JyQCqcAcLAcBIzYSOXBYZPZEc3IrCZri02sAzwCZKwPrS5xQOSNpQMwYQqp9wQALzNCAADKPMK06DNPq0vBXB0O2qEjLPvGzrAM/C3B430GNIKAaRBHAEhgHgzwgFEURAA"}
import { warn } from '@studiometa/js-toolkit';

warn('carousel.no-slides', 'A Carousel with no slide does nothing. Add `data-component="Slide"`.', {
  component: 'Carousel',
});
```

**Return value**

- the dispatched event, so a caller can read `defaultPrevented`.

## What happens

1. The event is dispatched — **always before any output**.
2. If nothing cancelled it, `console.warn()` is called **once**, with exactly `[js-toolkit:<code>] <message>`:

```
[js-toolkit:option.literal-default] Panel: the `tween` option default must be a factory function.
```

That exact format is what makes the console output greppable and what lets a listener reproduce it.

## From a component

`$warn(code, message)` fills the component name in:

```js
this.$warn('carousel.no-slides', 'A Carousel with no slide does nothing.');
```

## Deduplication

Core's own warnings are deduplicated by weak owner plus a misuse key, in a revisioned shared-runtime slot — so a misuse is reported once per instance, per element or per declaration, and it works across independently evaluated copies of the package **without retaining** instances, elements, declarations, runners or manifest inputs.

The public `warn()` does not deduplicate. Call it where the condition is detected once.

## Write a message that says what to do

The framework's own messages name the component, the thing that is wrong and the correction — `option.literal-default` names the option and the factory form to write instead. A warning a reader cannot act on is noise on a channel meant for monitoring.
