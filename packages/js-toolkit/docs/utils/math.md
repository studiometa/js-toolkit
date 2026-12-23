# Math

```js twoslash
// @twoslash-cache: {"v":1,"hash":"34ad034a6b93843ff81f4138642b1ba390ffa35c1ed360c419d779599c4374a6","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEa2YBbLIyJtBMRLzCC5AIzIVec9mHWadeg81omtu0t2tnSAHTDsFEUmmmyFlEFAgRBEQQAGEfLF5mXmVWVV4jKN4Ac3YSKVJmMGSYADo/NGZk4ORkEA4wAGs/fDQ0LDhEAHomgCs4AFo0CAhWSvY0XLg0QSgJORhC3NgiJsFxVjgmuWY0fFzauVYAYhl5LBAAXUOqYeZPJABOKlYYbLWkAFYqQtIchhC93xujXEQABioInw52YYjIVwAvhR0Ng/gRiBCXnQPiAWBwuHwhKJxJJeLdSIpDMYNDZzCsrKTHPpMriHLZ7FTbC43FgPF4CQcqAEgngAJJgGiE3qrGBJWkSXi6NAAdxgd14sogUogwigcHyLyKJTKFWqVFq9UaLXaXR6fQGQxGYwgEymMzmCyWKzWGzQW22nKOJxAZwuiAAjAA2G53ZIPRAAFi1b0meC9PzAf0BIGBoPB5EDQehsJweEIJHIyPoTDYnB4AmEYgkUhWiliqnp5iMWHmAFkjE3SPoW+3LF39Kr6u3O0zzEPW2g2/2x3Yuyz3J4LFz/IFgiBp5Fog2xfxSLbeJIxZlsmLJN0opA1mRNdRtUhSuUjPqCHUGs02p1ur1+oNhqNxkmZhphgWZ5nYRZllWdZNh2OtvVOV4PgAJmQ0N7nwJAAGYY3ePB4MTZMgRBTIMyQVDIR9ERoHhVl2V4YBvH2fROX0OteEhAR9zkXgAHIAAF/xtO1mE/M0fwGR0ILgXiAG4/BEpBQBRO44BrPB2hASFISAA"}
import { clamp, lerp, map } from '@studiometa/js-toolkit/utils';
```

Values in, values out. For anything with a time dimension — damping, springs, inertia — see [Motion](./motion.html).

[[toc]]

## Ranges

```js twoslash
// @twoslash-cache: {"v":1,"hash":"aad8f4450e2b2107cd38ffe9ae7c19ccb35fc6fa1fe2d8c4ca0a1474fee88c3f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEa2YBbLIyJtBMRLzCC5AIzIVec9mHWadeg81omtu0t2tnSAHTDsFEUmmmyFlEFAgRBEQQAGEfLF5mXmVWVV4jKN4Ac3YSKVJmMGSYADo/NGZk4ORkEA4wAGs/fDQ0LDhEAHomgCs4AFo0CAhWSvY0XLg0QSgJORhC3NgiJsFxVjgmuWY0fFzauVYAYhl5LBAAXUOqYeZPJABOKlYYbLWkAFYqQtIchhC93xujXEQABioInw52YYjIVwAvhR0Ng/gRiBCXnQPiAWBwuHwhKJxJJvPt/gBGJQqNQaGxkezkxwuNxYDxeL5YIl+AJBPDhfZJWLxRJrGC8f6AZAJCbxMtk8gUiiUyhVqlRavVGi12l0en0BkMRmMIBMpjM5gslis1hs0FtdhEWcdTq8PoSAGw3O7JB6IADsL3O7zwTJZPzAf0BIGBoPB5EQjuhsJweEIJHIyPoTDYnB4+IUJLiZNMtn0hmM1LzFisRcpDlstPcngzByobOCYQi3NJCSk0VS6TFWRy+S9xSQpXKRnlBDqDWabU63V6/UGw1G40mzGmMFm83Yi2Wq3Wmx2TKOJxAZwuiAdABZnfd8E8vW9Jr6In4Kn8AExAkGZcNIf7R6hwuNEUTagURTDF0yZLNVArcwCxg0h80seCqVzMgq3pGsD3rQJG05BQW2zNskk7O5uwlPtqGlQdZRHGpx2VKc1VnTUFx1PUVwNDctxNXdzX3J8bWPO0kAADhEq9XRvRBnko+9USw4dAyQABmD8wxoCNfxhf9YxCeMkRA5MQnRNM+D9YkeRzCk7Hg9CGVrf1/Bwjlm2iSyiP5QURTI3spQHFAaKqOilUnVUZw1edtSXfU10NTdjR3M0LXMw9bXOe1CUJCS3U9WSfU+K1CWfX4kEvENPzBDSf0hI8RGgeE6Xs4Ba30czeEhARSF1XgAHIAAFWOi5hGPCuc4sWHqAG4XBcSDCWeQV9EJf5uEm3gWl4ZbZoiRgOgWwFNpWtaNv+baCWJQlckeVb1qaTa/HYpBQBRO44AkMA8HaEBIUhIA==="}
import { clamp, clamp01 } from '@studiometa/js-toolkit/utils';

clamp(15, 0, 10); // 10
clamp(-5, 0, 10); // 0
clamp01(1.5); // 1
```

### clamp

```ts
clamp(value: number, min: number, max: number): number
```

Keep a value inside a range.

### clamp01

```ts
clamp01(value: number): number
```

Keep a value inside `0 → 1`. It is the case that comes up in every progress calculation, so it has its own name and no arguments to get the wrong way round.

## Interpolation

```js twoslash
// @twoslash-cache: {"v":1,"hash":"d8a72e8daf4276de42b3e720e37e55a874451e72bf1c89dc1742374ce3290ea3","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvVmSyMAtuzCJeYQfIBGZCr3nNaKtZu29SzcREPqtpbleOkAOmHbysEUmmmzKIKBBEERBAASTAaUndWcxheZlNzCV4tNAB3GBgpNIhkiGEoOAA6XzRmAHMg5GQQDjAAa198NDQsOEQAenaAKzgAWjQICFY69jRCuDRBKAl5GFLC2CJ2wXFWOHa9NHxCpvlWAGIZSJAAXROqCeZPJABOKhkwMq2kABYqUtIyubwjrF9a3CIAAMVBE+CuzDEZFuAF8KOhsICCMRoe86AxgiwOFw+EJRBYpHo5EQ2IIYPYbDolFgVgBZJQUkzUun6RmkHR5Fp0hmqawmTk0tC01m8hx2UU2ZyudyeXTMP5UfyBPDCrBxXgk1hkgSkCDyXiSWJmR6xSQDOKQLZkYrvcqVaq1BpUJotNqdHr9QbDUbjSbTPVzZgLGBLFbsNYbczbXYHImnc4gS7XRAARgArPdMk98EgAMy2z7fYJx+5KQEgkBgiFQ8iptNwhE4PCEEjkNH0JhsTg8byRBQ8oyUuUGCUmMwWNniwdkKVuDxeX6+JVBULhWRDGLq8dJFLpTK8bK5fJFEp2pBVGpKJ0EZqtDrdPoDIYjMYTKYzQPB0OrdabaNoPZDh8M4Lg+DE0zuGos2eRA3moK4vgxKDjlLMBAQAJlBcEzBrJAgQbahEWbFE22odFO2xHsiUYTUyTZKkwEFellFHdleGZIURWnNiBW5FjuI5FYmK4vlbDZWcZS8Es/ACFdVXVWjYn4XV9UNBITQNcIcmYS18GtU8KnPB0r0aW83QfT1nx9N9/VmeZFmWH9Iy2HYANjeV41Aq4MQADjgh5szzAtELwaSASCytsMhCI8JhBMRGgJFpXnXhgF7LAdCJXgYR1PVeAAcgAARsj9Sgsp9vTQRzwzgfKAG5nGcX5GBBXgUyBVqgUKNNuDq3hOl4NMgWcaiM14Vr2p0CaOt6/r2kGoFfDs5gkFAdFMjgCQwDwHoQBhGEgA"}
import { lerp, map } from '@studiometa/js-toolkit/utils';

lerp(0, 100, 0.5); // 50
map(5, 0, 10, 0, 100); // 50
```

### lerp

```ts
lerp(min: number, max: number, ratio: number): number
```

Interpolate between two values by a `0 → 1` ratio.

### map

```ts
map(value: number, inputMin: number, inputMax: number, outputMin: number, outputMax: number): number
```

Re-scale one range onto another. It is `lerp` with the input range worked out for you.

## Wrapping and folding

```js twoslash
// @twoslash-cache: {"v":1,"hash":"88539f0233bf9628b7d3aa46a0acf65c4761c064b9b6901ad18f4603a7fc1292","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwAiKyiMibQTES8wggLYAjMhV7r2YFWq069zWkY3bS3SydIAdMO3VYIpNNNmUQUCCIREEAAxGSheZl4FViVeTWYRAGsIsHD+dzR8XgMI3lJmMABzZWzPTQhhEXheCH5+OIhMhuEoOAA6HzRmQsDkZBAOMESffDQ0LDhEAHopgCs4AFo0CBlE9jQ2uDRBKAl1GC622CIpwXFWOCn1Zky20fVWAGJ07wBdV6ot5g8kAE4qVgwIqZJAAFioXVIxQYQReUB8g1wiAADFQRPhvgkaOREL8AL4UdDYJEEYhkTp0GEgFgcLh8ISicSSXgAd3yWHkihKxmsun0hlUVlM1wsgvstjF1icLjcHlZ7J8fgCeAA6uzctFYjlIvkiiV1rxAcwSHA4hgamAYM1UilwiIIPtTfEkmbeJkrY18GQOhDur1+oNhlRRuNJjN5ksVqw1hstjs9gdmEcYCczuwLlcbvg7mgHo82cwsCB3p9ITCAIwAVgBQMKIMQ4Oo32heALRYBBiRqJA6MxYnJiCrBKJODwhBI5AhlKYbE4PHlhc5MW5QtIfIMdl5ZlFPLIEt3jmcrgyC/bvn8gRAasLGq52SkOoKxRUBqNJtdkit5Ratt49sdcQJMkmjmu6NTuqQPpNj0SB9AMBhBgQYwTNMcyLMsqzrJs2y7A6ibJqm5yXNctz3E8bbFh8IBfD8iAAGzdoCwL4GCvpQgcrYKh2lpIAATGiGL5P2OLIsO1DEmOZKTtQ05BDSc70mES5KJuwobpKwrmKpNjadKx5ynCioXngoSyLey6AS6BRpBkWTankT76mUFSiNUtT1OUTTfqk7SdH6sEBghIzIWGaGRphsY4QmhzHKcRGZqRuZPIZJbUWWSDlsi1YDLW9aNpCLawmECKdkgADMAl9tiSCiVR9qwHgMonsAXhQLoba8HiAikA6vAAOQAAJxrh+xdGFGHRuscXpnAfUANxOE4baMOW5a6KivCZdwc28DMm28LwgAoBKUf54U6QF5C5UBOHCK1rbwG1bTte2/Adx0Gt5VTnUkPijcwSCgJSQJwBIYB4PMIB4niQA"}
import { fold, wrap } from '@studiometa/js-toolkit/utils';

wrap(11, 0, 10); // 1  — it comes back round
fold(11, 0, 10); // 9  — it bounces back
```

Two behaviours, two names, no flag.

### wrap

```ts
wrap(value: number, min: number, max: number): number
```

A carousel that loops: past the end, it comes back round to the start.

### fold

```ts
fold(value: number, min: number, max: number): number
```

A value that reverses at the edges rather than looping.

## Rounding and averaging

```js twoslash
// @twoslash-cache: {"v":1,"hash":"93ac133348e91290798ba91505909a5b116661d448e932aca0a7408ba8c150b9","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvALYxmYRmEHSARmTiJepOVEmsMvJarLIAut01G1pADph20rBFJoZcsJRC6RCRCAAq+DC8zKTsaPiy4iJu8rwQ/LwRwQDm7CRSVuoAdLwAglIwjpi8HHCuzCSkzCnwSRC8AAYADI3Znmg1vsjIIBxgANae+GhoWBoA9BMAVnAAtGgQEKwD4dnlglASUczZsEQTguKscBPSzBHZI9KsAMSy8iCmplTloQyIAJxUrDBgKREkAAWKidUi1D4gB4eH7sMC4RDNKgifChZhiMhIT4AXwo6GwCIIxExoLokJYHC4fCEonEki0EGEUEYRDYghglmU1govFgIgcbDgAH5OcZSBZDFyyHYHE4XAymZ5vL4QAAlRlgKAhXis1js+pJIK8NIZSVi+KJPkCk7tUFdJA9PpwoZUEZjSYzeaLZarNDrNCbbYwTp7GAHI7sE5nC74K5oG63UgaqBPF4gN4uJAARgArD8/gD8Eg89RQhC8EnFbD4UgkSAUWiMeRELncficHhCFUOmSmGxODwFZqWWyOWbubyYPzzicReOyBKsrZ7I5nK5K5qlRAfHh1Uztbr9YtDal0n956QLZPp4LbaWUt1ev0XQRRuNEFNZgslis1hsthAOyhuGxynOclzXHcG4ps8rxgh8ABsWb5v8gKICWYLln40GeP0CIAEzIqi1RNrWbbUASnbEuQpL0H2lKDtCihSqQGhaDoegGEuZiLixMqrvK0JbjufiBMEoThJEwbsDE0JXskxpnpkLFwLkBS8EUWAlGUFRVDUdTHi0bQdPaKBPs6wxvh6X7er+fr/kGIb7IcoHRhB8Z3EJsHpvBSAABwAOwoYWwJ2uCwZ4EJ1YIgAzERjY0M2zTYmmIjQISsprrwwCxGAPLQbw2ICEm0i8AA5AAAg5gHBswnrfj64QuZGcBlQA3HYdjQYwWbZPhMVAnmvD4dwbW8FMvC9f1dhMcgyHDTycW8EC5hjRN+HZDmng7EgoBkn8cASB4fizCA2LYkAA==="}
import { mean, round } from '@studiometa/js-toolkit/utils';

round(1.2345, 2); // 1.23
mean([1, 2, 3, 4]); // 2.5
```

### round

```ts
round(value: number, decimals?: number): number
```

Round to a number of decimals.

### mean

```ts
mean(numbers: readonly number[]): number
```

The arithmetic mean of a list.

## Series

### createRange

```ts
createRange(min: number, max: number, step: number): number[]
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"6633c55c3ef78b6cec831377caf8da60f16923cd6b33d09baeda99459f424de7","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEaRjMaAJWZgA5jEYBbdmES8wgjQCMyFXhua1d+oyd5waWKweOluTm6WQBdADph2GlgQpGjSsvIwSqq4VFAQIgiIIAAq+DC8RGyC8AKkEBq8AAZaYIW8gli8aBBF5rSFppLp9jCVzFjMIQB0fn4Aoswi+BlZ6exw0vlYgjRQuflVabzasLS8pPJppIvKvIMiBoKsEVCmcDXMfvwbYhJgbHYOvHE5kKFQpOz8aF28AIKPVq8ADu+HYQ2WEzevCCcHY4hIezAc342nhMD8sDgMnYxihNQ20SRc1kaEEpDAE12MECmD2pA2GC6lGozBUiWQyBAHDAAGsWfg0GgsHBEAB6MUAKzgAFpqhBWLz4V17IIoBINDA0MwurAiGKZuxWHAxeY0PguoKNKwAMQyOQ0QlqEBeLxUeydBiIACcVFYMFU5qQAEZg1RtaQ1F6QPaIlFnX7tLhEAAGKhDTqDR1Ib0AXwo6GwyYIxDILJo9CYbE4PDCDsiyjUmm07hcpjqrdsLUcemcZDcvY83j8ASCITrccbMRAcQSeFS6UyrGyE2uC2K2jKFSqNWKFgavCagLaHW6vTAAwhS+ykMmgRmMBReQK5rGyLo602ZB2Un2h2OsxnBcVw3OIkgPN2zwQK8EDvJ83y/ACkGguCwzjHosEwhAcIIukygomiNCYvAOJ4hhn5Evh6xauSlJIrwNJYHSnSMsy4ZshyXI8vyVCCsKooStKcoQAqSo/Kq6r5FqOp6ga4jGqamyWmg1p2uEjpTi6bogB6IRIAAbGG3IBioQaIKG7GRlqeCxoommJmAyYAEzpvgmZiGWqa5tpIjQMWo7BKEwATnZRK5vMBQAOQAAISRq0lSrK8qKvCclGnAkUANznrZDbRIwaa8GGvApl0TkAKzcJlvASrwyCFaVFWmKV5XNV0ADsrVFV4LKatqSCgHQNCUnceDSiAua5kAA="}
import { createRange } from '@studiometa/js-toolkit/utils';

createRange(0, 1, 0.25); // [0, 0.25, 0.5, 0.75, 1]
```

## See also

- [Easings](./easings.html) — shaping a `0 → 1` progress
- [Motion](./motion.html) — everything with an elapsed time
