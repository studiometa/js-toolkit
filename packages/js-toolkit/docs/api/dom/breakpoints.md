# Breakpoints

```ts
BREAKPOINTS: Readonly<Record<string, string>>
getBreakpoints(): Record<string, string>
setBreakpoints(next: Record<string, string>): void
```

The named breakpoint set is the single source of truth for every responsive spelling in the framework.

[[toc]]

## The defaults

```js twoslash
// @twoslash-cache: {"v":1,"hash":"abb0eb31a5d5f8b11d0f0557cacf0baba2c20615ece91022531d891dace28271","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpeAIQBKAUQCCAaQAKAeQCSAOQAqAZUS8JMZlCGsMAHn2DSUUyNLswAcwq9b9hwD53AHTDsAtlgQpKKSsoqqmlqUIEb8CIggACIwAGbMAK6somDMfjBQvETsMADugcG8JexQaPhwzlz8MGBQbgB0vACy+ZwAtACO6WQYvAAGpDB+o7zpcPC8tTC8AEakECVzpADkcLz27GicrLwpQqJw7ABeMM6Qoou8axCiMKyTzWg7AhAB6TQFF2ubWiaGYDniyGQIA4YAA1tF8Gg0Fg4IgAPRogBWcF6aAgEFYsIObRE6VaPxgoLasCIaOYWHYaKMfjRqwMsMC9jQcDaiL8rBAAF1BVQRMxgkgAJxUN6OWpIACMCqooNIDkpeFC8mU6m00RhuEQAAYqPx8OLmPwaOREJKAL4UdDYQ0EYhkEF0BgJFgcLh8FLpMBW9hCXjqtBiCbMDkQLlwRjcXQWILWVyOZxpjw+fzlUThyPszlgbnRWLxED6NDpUhgXjMb5YEYQFILfBLS2HEgrKMxrkuSnAlVgiFQmHwqiI5GojHY3H4wnE0nkvJUml0hlMn6sntF7m8tD8oUikBiiWIABM55lzQc8sQCoALEO1RqEvmd7HiwgZfZDSaQGaFpWu6F7ng6To4HghAkOQKqekwbCcDwYaUgW0a7vGiZ6DAlipmgdjpi4+FuN4vgBEEeaoR+calhAcR4JW1a1vWgiNrwzatu2wZdmy6GfucA4gsOSCQtC9jjgQSIouiWI4niBJEmgJJVsulLMNSMC0vSjLMtuhb8TyfICsKoqql6ADsyrQjed6Ps+4Z4O++k0T+YCGleAHmqQHYgUa4HUM6UFurB1Dwd6iF+t8wghNI2oRNoSYGEYYAmOYOEpjYxGEZmnjZuRFRauEupRFQZZ4MkaSZNkuT5IUxRlBRlTVLU9R1nATQtO0XQ9MwAxDKQIzjJM0yzPMDyrOsmxfPshxsCcZwuFcNy8HcnGPPiLxvHkxZfIIvz/ItQJCeCImjuJCJSdOslzgpi4qSGK7qWu2mbiyvG9l++6HiZJ5mYqRoABzXnK+CKlZqoOQkhU6pE+q/kgADMppeT5Np+cegiwHgOaNcA4ixUVkTOE5fFxrwdonGsfi8FsAACS4PWp13yQunwANw+D4JMfdyCZs7wGJrfw1YTMW/ZoD40PxVo/OCw8sCVVk34gI9SCgJ6zQXEIeDYiAdp2kAA="}
import { BREAKPOINTS, getBreakpoints } from '@studiometa/js-toolkit';

getBreakpoints(); // the current set
BREAKPOINTS; // the defaults
```

| Name   | Min width |
| ------ | --------- |
| `xxs`  | `0rem`    |
| `xs`   | `30rem`   |
| `s`    | `48rem`   |
| `m`    | `64rem`   |
| `l`    | `80rem`   |
| `xl`   | `90rem`   |
| `xxl`  | `120rem`  |
| `xxxl` | `160rem`  |

These are the names every `data-component:<name>` and `data-option-<x>:<name>` suffix is checked against.

## Replacing them

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4b42e771abeec15e9d62c16547c9299f1e31ca721459d616c3da77ca84c8a96e","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvODDQAhUjGYBrLBHZg0cRmDppEvAEowREUlAA8cNKQ0BzCtJv2AfNwNF1UADph2AWzVSNGlZBSVVdU0EKigIEQREEGMsVmYRGF40fEyuDLAoe14wZn8YKF4AI0UVNQ0QmRDmAt5FfkU4fF508RJpQUq4EVtKsjgAOkpqZjtE5GQQDjBlKfw0NCw4RAB6bYArOABaNAgIVmV2NHHrQUKIMrRmcdgibeYsdm24/23qiLrouM1v5WCAALpgqjWZjBJAATiorBgYDs2SQAEYACxUR6kOyyPCNcK1KJaKZLXCIAAMVBE+BhPTI8IAvhR0NhKQRiEycXomGxODxQvIapF6tpdPQDMZTOYrM4UY5rLYUW4PF5fAEgg0wqKAWTYvFEskYKl0plsrkhsjCijiqVylU9aThd0Wm0Ol0euw+nABkMRmNJjiZnMFksVlQ1hstrsDsdTudLtc0LcJA8ni83h8vvdfs7xUC0CDwZCQNDYYgAKwADkRyNR+Ax2OmeIJSSJBei5I0lIATLT6aRGeRqaz2Tg8IQSORefQmFhSBAcMEMHxaFsnCq7FMKwxEAB2A/1lFoxAD1v4/cgDc93RIADMg4ZYiZ5/H1A5U+5s+ofKSjCLsuZCYHwm7KvYu64vucLoiejYYiGbbXjEiy9kgLZ0i+NCjn2H6YJOSTTjyf7zgBQErqBvD+AYEEolBML7uiVJVvBZ5wZe7YgP4d6UqxIBYcOr64fhX5ET+Uw0GRICAUulFrrwrC0QqO5QtBGLogiiwNuxSFXngoKIuhiAAGzPkJOFIHhbKfoRXIzpJ/4yRRIEKbQSlbpBamMRiD5Ptpp5Nueelce5vFIMeAlDiOVnMmWpiwHgWpmCEwDCsSYrRLwzICEu/i8AA5AAAjcdwZvsRwnGcFxoAVADcvi+J2/yktowC+LwvAbgYBVUoo/gFRQHXSD1mI1v1g3DTRhUmZiE1DVIik9TWfUwANC2de5PVwiZ82+My3B1VMGZIKAejInAEhgHgBwgMyzJAA="}
import { setBreakpoints } from '@studiometa/js-toolkit';

setBreakpoints({
  xs: '0rem',
  s: '48rem',
  m: '64rem',
  l: '80rem',
  xl: '96rem',
});
```

`setBreakpoints()` is the single source of breakpoint truth, and calling it does three things at once:

1. **rebuilds the scoped attribute names** — every `data-component:<name>` and every `data-option-<x>:<name>` spelling;
2. **replaces that slice of the observer's `attributeFilter`**, draining the records of the previous filter first;
3. **emits at once** on [`useBreakpoint()`](/api/services/useBreakpoint.html), so a subscriber sees the new active name immediately.

## The values are in `rem`

And in a media query, `rem` resolves against the **initial** font size, not against the root element. That is deliberate: a breakpoint that moved when a component changed the root font size would not be a breakpoint.

## What uses them

| Feature                                                                        | How                                            |
| ------------------------------------------------------------------------------ | ---------------------------------------------- |
| [responsive options](/api/html/data-option.html#every-option-is-responsive)    | `data-option-x:<name>`, cascading upwards      |
| [responsive components](/api/html/data-component.html#responsive-declarations) | `data-component:<name>`, replacing not merging |
| [`useBreakpoint()`](/api/services/useBreakpoint.html)                          | the active name, as a service                  |

**A suffix that names no configured breakpoint** gives one `responsive.unknown-breakpoint` warning and is ignored — including the v3 list syntax `:xxs:xs:s`.

## What it costs

- The `MediaQueryList` objects are built **once**.
- The active name is **memoised for the length of one task**, through `utils/memo`. `setBreakpoints()` and the `change` handler of a running service clear that memo at once.
- A `matchMedia` subscription opens only for a component that declares [`option<Name>Changed()`](/api/methods-hooks-options.html); connected elements with a scoped `data-component` share **one** reference-counted subscription. A page with plain declarations and read-only options opens **none**.

The breakpoint service is part of the core graph on every page. What a page pays is the subscriptions it asks for.

::: info The defaults and Tailwind
The current default breakpoints are **not** aligned with `@studiometa/tailwind-config`. That alignment is a separate product decision. Call `setBreakpoints()` to match your own scale.
:::

## There is no `defineFeatures()`

Breakpoints are the one configurable feature, and `setBreakpoints()` is it. Attribute names and the attribute prefix are not configurable.
