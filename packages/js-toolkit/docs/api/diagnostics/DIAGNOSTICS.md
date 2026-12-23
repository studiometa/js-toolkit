# DIAGNOSTICS

A deeply frozen object of every code the framework reports. `ToolkitDiagnosticCode` is the exact union of its strings, plus any `'<namespace>.<name>'` a consumer reports.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f6bdafcc7f68b124f42336176ee1d936ab41547ae21eda5004abe2086d90dc66","data":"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="}
import { DIAGNOSTICS } from '@studiometa/js-toolkit';

DIAGNOSTICS.component.loadFailed; // 'component.load-failed'
DIAGNOSTICS.responsive.unknownBreakpoint; // 'responsive.unknown-breakpoint'
```

[[toc]]

## `attribute`

| Key                | Code                          | Reported when                                                               |
| ------------------ | ----------------------------- | --------------------------------------------------------------------------- |
| `unknownQualifier` | `attribute.unknown-qualifier` | a watched namespace with a finite vocabulary gets an unknown qualifier head |

## `callback`

Every one of these is **reported and continued**: the failing callback is skipped, the others run.

| Key                              | Code                                         |
| -------------------------------- | -------------------------------------------- |
| `signalFailed`                   | `callback.signal-failed`                     |
| `contextSubscriptionFailed`      | `callback.context-subscription-failed`       |
| `contextTeardownFailed`          | `callback.context-teardown-failed`           |
| `attributeWatcherFailed`         | `callback.attribute-watcher-failed`          |
| `serviceFailed`                  | `callback.service-failed`                    |
| `schedulerTickFailed`            | `callback.scheduler-tick-failed`             |
| `scheduledTaskFailed`            | `callback.scheduled-task-failed`             |
| `domUpdateRunnerFailed`          | `callback.dom-update-runner-failed`          |
| `extendableEventExtensionFailed` | `callback.extendable-event-extension-failed` |

A scheduled task also **rejects its own promise** with the same value.

## `component`

| Key                        | Code                                   | Reported when                                                     |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------- |
| `loadFailed`               | `component.load-failed`                | a lazy import fails — once per name, never retried                |
| `mountFailed`              | `component.mount-failed`               | a mount fails                                                     |
| `lifecycleFailed`          | `component.lifecycle-failed`           | `mounted()` or `unmounted()` throws                               |
| `invalidMountStrategy`     | `component.invalid-mount-strategy`     | a `data-mount` value is unusable — the component stays unmounted  |
| `invalidFamilyDeclaration` | `component.invalid-family-declaration` | a `config.components` value is neither a `Base` class nor a thunk |
| `configConflict`           | `component.config-conflict`            | `@component` and `static config` declare one key differently      |

## `event`

| Key                  | Code                         | Reported when                                  |
| -------------------- | ---------------------------- | ---------------------------------------------- |
| `invalidEmitPayload` | `event.invalid-emit-payload` | `$emit()` gets a payload that is not an object |

The event still dispatches.

## `manifest`

| Key              | Code                       | Reported when                             |
| ---------------- | -------------------------- | ----------------------------------------- |
| `duplicateToken` | `manifest.duplicate-token` | a manifest declares a token already owned |

## `option`

| Key              | Code                     | Reported when                                              |
| ---------------- | ------------------------ | ---------------------------------------------------------- |
| `literalDefault` | `option.literal-default` | an `Array` or `Object` default is a literal, not a factory |

The value is then used as declared and **shared** between instances.

## `protocol`

| Key                  | Code                            | Reported when                                                       |
| -------------------- | ------------------------------- | ------------------------------------------------------------------- |
| `lateRegistration`   | `protocol.late-registration`    | a negotiated-event listener calls `wrap`/`waitUntil` after dispatch |
| `unappliedDomUpdate` | `protocol.unapplied-dom-update` | a claimed runner resolves without calling `apply`                   |

In both cases the change still happens.

## `ref`

| Key        | Code           | Reported when                                                                        |
| ---------- | -------------- | ------------------------------------------------------------------------------------ |
| `mismatch` | `ref.mismatch` | `config.refs` and `data-ref` disagree on the `[]` suffix — once per instance and ref |

## `registry`

| Key                | Code                          | Reported when                                         |
| ------------------ | ----------------------------- | ----------------------------------------------------- |
| `conflict`         | `registry.conflict`           | a name is registered twice — the second is ignored    |
| `lazyNameMismatch` | `registry.lazy-name-mismatch` | a loaded class's `config.name` differs from its token |

## `responsive`

| Key                 | Code                            | Reported when                                                               |
| ------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| `unknownBreakpoint` | `responsive.unknown-breakpoint` | a `:<suffix>` names no configured breakpoint — including the v3 list syntax |

## `scheduler`

| Key                    | Code                               | Reported when                      |
| ---------------------- | ---------------------------------- | ---------------------------------- |
| `backgroundPostFailed` | `scheduler.background-post-failed` | a background turn cannot be posted |

## `service`

| Key             | Code                     | Reported when                                                                                        |
| --------------- | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `missingTarget` | `service.missing-target` | a caller-supplied mixin `target` resolver returns `undefined` or `null` — **no subscription starts** |

## `storage`

| Key                 | Code                         | Reported when                                    |
| ------------------- | ---------------------------- | ------------------------------------------------ |
| `accessFailed`      | `storage.access-failed`      | a provider's area is refused or full             |
| `serializeFailed`   | `storage.serialize-failed`   | serialization throws — **nothing is written**    |
| `deserializeFailed` | `storage.deserialize-failed` | deserialization throws — the default is returned |

## `swap`

| Key           | Code                | Reported when                                                         |
| ------------- | ------------------- | --------------------------------------------------------------------- |
| `selfIgnored` | `swap.self-ignored` | `self` is passed with `append`/`prepend`, or content holds no element |

## Consumer codes

`ToolkitDiagnosticCode` also accepts any `` `${string}.${string}` ``, so a consumer reports on the same channel with its own namespace:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5b9909455a258764deebb8bdb6f35c00a6ee7bef4f2895b5c823016368563ce4","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAO7NSYRiOgxEvACoQIrANbs0AEU4BzSHHEiAwsoq8AtvDjMjK3mdLswRm8F5LbWSRgwNBs0OWc0XgBfAH5VQydTcytgujRuVQtBMwhbAFESYIAeDS1dA2Mk9hF9GDD2VgA+AB0wdn8IUkjZeUoQKAgRBEQQACUYAK7eZhk5Ns9eSV40fBheKEqIM2rffGYwMBhWADpW1oBBX1yAw+DeUgnOtDhl/FIIQSN8XlbgAAEOGBtD8wAAhLgwY4AEh6UlaUVaNmk+Gq334DVYLw8vD0Lwg0ikYGY9la+ygvCOMHswWO6hRWJeKzW/E6tgEnSusBkem+kBxYDM+xEazQEHujymXF4gBQCaatWzQQSsGAAWmVJFYvFWrBwpBsHJmIlYXBeyNROJekEiMwABuC4DAbcc+mEjMNkMgQIDtH18Gg0Fg4IgAPTBgBWcBVorKemOZkEG1ydWYx1gRGDzCw7GDG0SW3McGDsOOftsrBAAF0K1RBV0kABOKjKzwrJAAFioYVIETwsL6gNwiAADFQRHtSMwxGQG1EKOhsIOCMRp520kw2JweLN5IplKpSjo9AkTPnqlZYDZ7HBHM5VG4PF5eD4/DcgiFluE6tE4rxj1VLJIND0BkvBZDk+SFGgJSaIeFR5tsNTJg0LRtB0Ux9lQAxDHg4yTNa27zEYixSEy6ybAhuz7IcJxnGAlwvoEdwPHhjJvB8Xwgv83ogvakIwnMIIImASIomOAgYliUi4osBK8ESJJEmA5KUtSaC0mo9IWq8zKsuypCcms0g8nJYoeIKogimKzFPNMLyysw8qKsqaowBqWpHLq+r6YaxrXjIonfOwloQPhdoQk6LpOO6nrer6/qBiG4aRtGsFxmgCYSPYYSpq5GZZjm5EFkWcwlmgZaVtWIC1gwiBtgAHE2QRGK2tWdp+NUgBhXoeIOABMo7jpONDkMOs7zjgeCECQ5CrvQTBYO8uqYHwf6ngBqT0McDG3GgP73gsAA+vDCLA6KHFAfTVUgACM12Nl6TUtfdXY9iM21vv2PVIP1IBjnIQ3TogADs11RJVSiwHg7R4U+BHRAI7xsgA5H88aJllzBJVGMHlEjADctGwowSMiHIHwOickAqnAHCwHASM2EjlwWGT2RHNyKwma4tNrAM8AmSsD7HAzsPvcEqhIyz7xs6wSPRNweN9BjSCgGkQRwBIYB4M8IBRFEQA"}
import { warn } from '@studiometa/js-toolkit';

warn('carousel.no-slides', 'A Carousel with no slide does nothing.', { component: 'Carousel' });
```

## Import it on its own

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f5a4716e9c9971d9f8015a4e726273b2b1ad845865ec597d9677cfa4fa2cd09c","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpeAEQCSAQQDiAOQDyAZQAqEgMJLEvAEoxmUIawwAeYAB0wva71L7DYY72Zo0pdgCMArjW16DRqYWVjahdgGOGLxeYADWkADuYACKXmzsAGbsZNrmIC5unj4wAHQx8RBJALQAjmkcWWR5ANyWoQC+AHytIdbhDk78bKwezPyxfvaBZm2hNv2BvHDsAOZgbABizOysMFC5IEOsI2OxJctrbFUZ27tQLbNztlORAkI09EpeHnD87lhodhCLY7PYHI4ncYlQRgD5oKpwb6/f6AoTXW57B69OYLV4wuEqfSkQxJEF3cHDUZQ/F0eE0ZjEypgdGg+4gHpPPovJwFdzeGgAdRc/HwZDJYN4eQhVLOvKKNCqCWFotILLuWM5zwiTjgZCI7H4MHF+0lh0pp3OeoNMDVmPZjxx3Kiv1FUC8u1IKgNsWNFOOMvOIr27rIVUB41tbI5nNxOqDbruKi4PoxJql5qhLuDdzDycjGpjTt4hgAtgBVLBQFwwHQxMBi1N+yFnUtVLyV6tVUh10M3VkFp6xqK0mBgKseXYAURIsMn9FHy2BjdN0otI7HzAnNpgM/h68XzL76vt2K60esJUvvAAjNfeCWIHZeJeSuetQNnUqsJNtUEHWEi11VgMgkNZHwlPI4C/S1gKqVZIDsKMHTPSwuksdgSywR9REkWRFFUDQlEoEBDH4BBEBAJQ0E3XY3lgOABAZdw9l4DwojQCAIFYWJ2FEKBODAkQDTgEpiOolZyOQZAQA4OJiPwVwsDgRAAHoVIAKzgMNOO43jzjQLx+IgEsYGokpYCIFTmCwdgVP45hBPDOAVNw+RlDUTQSgUktWBAABdPyqBEBkGEQABOKhdjAFY0HwJBbyoajSBWUy8Fc/CPKIyL2HrJAAAYqBFBkxhochwvaQLDmgXAKIwrDSFEYBxGkNyCM0Xh2l4DJSGM3gAHIAAEREMoETOojStI4rieLQFyWoywi+uaYixuYJBQH3IEwDwTSQHadogA==="}
import { DIAGNOSTICS } from '@studiometa/js-toolkit/DIAGNOSTICS';
```
