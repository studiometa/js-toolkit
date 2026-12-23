# createContext

```ts
createContext<T = unknown>(description?: string): ContextKey<T>
```

Creates a typed injection key.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"8ea1048d5a6706495cd488eadac2c703c177936468987da74f3b6234641ddbf0","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEaRjMaAYUk16AHgAqvALy9hAa0gB3MAD5GsODPZZxkgPyJecNKXZgA5t0dKwKtAGkYDA0TAB0wdgBbLAhSNGlZeRgfP0oQKAgRBEQQBUSaXmZeTBwoaWU6eL0ggDo0tGZ3bORkEA4wPTT8NDQsOEQAegGAKzgAWjQICFY9djQa50EoCUiYBprYIgHmLHYBkQr6ffzkw/nuyNYQAF1rqmdmOKQATipWGA80fCQARgBmKgNUjuNZ4GRyRRnNLtXCIAAMVBE+EezDEZBeAF8KOhsLCCMR0YDKkw2JweLw3DRSPxUTBeABldjuMBsDTaXQdIymcJRGJxBlMllXKgZLJ4ACCvESYnYJF4RDYgjphjm+CcGFE+FIkgggjgTkEACNLK4bBIwHA6vcgQxEAAmV5tD7uL5IABsgMeINtIEZzLY0LcsIRICRKLR5HtzyxOJweEIJHIRPoeEpZBpIjp9I4sFI4t2aQeT0QAA4Q+9Pt9EI6gd68Nn2Ln8+xA2BYXbEcjSKiqb84THqLj4wSk9RiTlGFhtTg4hg+A2m7sFg0aI4/ULVMBwrwdxSwLBaI4wIJIoayABucIYkyFm0vAAsb2drsQAFZPcDQTkHjRW7CAaGXY9ui9oDiUeIJoSY4phOpJcHwabUrSAr+qwbI6PoXJhBE0SxPE64BiKmTZCAkrSuIcoKqwSq8CqXzqpq2qQHqBrGlYZqSJat6PLaPxwj8T6Vu6H51jkBHCm0QZIABYbdhGmLYoOcY5JBo6pBOU4QDOmAIfudBHieZ6jkWvF8YJLpVu+1Bel+IBuAef7SZ24a9ogPwlmBQ4qSO9TjiAjCrF80DzjmZDNjU7gQAAcpUjBePKECNtxxb/OWz5Vh61mfj6kUxSmbxSYgj6AS5IF2p5yn4omvkwaGnH4aFpApJU3hnIEwQLmFuw3taPG/G6HZOkJbkAbWtmdU1UIFW2SAAOzOXJrn/BVEE+cmPosBw8EJBCpy+JUqgTc2ZgWOxthgA4TguG4nitft9DtYdjXHTyuH8uCSTNfl6TEXgeS7YUxS4mUBz3VUtT1I0zStO0nRUN0vT9EMowTFMMxzMuSwrGszAbDAWw7HsoN+Mcu1fecaCXDcdwgCZvyzSW5kvv8Im2R9kJg45iDzSVi1ldGingcO1Xram+1IZmDLPQWvUpc8g0VhZLysz6R0y5JM3cwtwGRvefwYjTBywKmb3xMAO2fWcFBAzgKFCrwGICNqkS8AA5AAAosywQIFzAjOMkzTLMaCu5eYA8uLGZZtL7C8FuUhXUka6Cqy5v2fpvDHqeZAOyYYc7rlsXxUQiVQGHGLhOEdB8vEoPOFLjZkOT7Ls3tfhPY3ebdYwrtwI1rvcOeaS+0goCVB8cDmngaAIBiGJAA="}
import { createContext, type Signal } from '@studiometa/js-toolkit';

interface SliderApi {
  state: Signal<{ index: number }>;
  goNext(): void;
}

export const SliderContext = createContext<SliderApi>('slider');
```

**Parameters**

- `description` (`string`, optional) — for debugging only.

**Return value**

- `ContextKey<T>` — an opaque value carrying the phantom type `T`.

## Why a value and not a string

**The identity of the key is what resolves.** Two keys with the same description are two different keys, so nothing collides — and the type parameter is what makes `$inject(key)` give a typed value with no cast at the call site.

Declare the key beside the interface it carries, and export both:

```ts
// slider-context.ts
export interface SliderApi { … }
export const SliderContext = createContext<SliderApi>('slider');
```

Provider and consumer then import one module and agree by construction.

## The default is `unknown`

`createContext('name')` with no type parameter gives `ContextKey<unknown>`, so `$inject()` resolves with `unknown` and the consumer has to narrow. Give it the type.
