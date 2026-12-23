# CSS

```js twoslash
// @twoslash-cache: {"v":1,"hash":"d62b08805c01da25fba26a95811580ea6c15c731d31bde2726827dd369738940","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvALbM0pdrUZZSELHAD8iXgFk5C2gAVV67trjz2YAOYAdMO2lYIpNDP2LKIKBBEJEIABiLrJuzLwAwgDKUbzyzGBw/CHulrQAdF5ozNb+yMggdMxOrLhUAAaVAFZw9qEGjMC8cCJsMAAa2gAM6QCsFM2tpQCa3X28AL7cANz2APRzqQ09/bxdA+trfRsb3PaV5SAAuhQFHGAA1l74aGjqiAs1ALRoEBCsF+xo6RaCUBLSGDZdKwIhzQTiVhwOZ+ODpG7SVgAYnqniOJxAFmYriQAE4qKUbGh8EgAGxUbKkaxAvCo2hec64RDrEAifDY5hiMh4iYUdDYJkEYjcil0BgBFgcLh8ISicSSOKkBJJELKExwbQAFSViWSpGkxjUPHMlhs9kczlciuVeukXh8fjwwX1cl44WisXiupC6Xs9k1+BgcXwpBgQeYtHgvAg/Dd1sSrDkEik2KDkiD5S9cETNAAzFBygMElBg0G4IRXOywCWY/ZwqpsvKwEXBm1o6Q43ALjAAO68HtWODRkgdr5DnCkJ4R9jjkxkcTwTIUnJ5ApFEplEAHGr2LO2xq8WjaACMXU2LTaY16kxm80WWZzMHzjFPXSwtA278/tD4F9KjBWPYwAOY5ThAc4rioG47g1R44BeN4Pi+H40D+AEgWYEEYDBCF2ChGE4DhBFkT3EJjgxLEcUQY8AHYCRgIkSUQfFqGxalxWoHUVX1BkrCZFk2Q5LlyGomiJgxERoEFC0XDcJo6QGUj9UmARVGkXgAHIAAFfn+CBAWyOZnled5PjQcFITgDTpi8AzmCQUAxQYuBkzwGoQAmCYgA="}
import { matrix, transform } from '@studiometa/js-toolkit/utils';
```

[[toc]]

## Transforms

### transform

```ts
transform(props: TransformProps): string
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"074459e75d91f6381317187590594a7891844c79675ec574bed75ae94ff122c9","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvNKWZg4/CKQC2jLKQhY4iXgBVZ8xSoAKGrdx1wZ7MAHMAOmHbKsStNIMKlyyiCgQRBEQQADFvZndmXgBhAGVYjzkvFQA6R0ddfBhpfFIYbOZaeF4Ifl4omSTWCIkpZjySsGyAA0r5apoAZihminKwKBzsuEJSNHw5QdLHKI00Gsk+qLgRNmylct44AGsYAHdePZs4EpJSXnY0E5xSAFpC9muzMnF4FN952yDkZBA6ZhcrFwVGaoIAVnBHG1kqpgLxaDoAIwABmRfRWax0yJSAFZeABfbgAbkcAHpSYl2hEYN1GCjkVhaH0GUzeCy+BigYxsTjuI5Qc0QABdCi/Dhgba+fBoNBaRDkiG3NAQCCsbaXFJWQRQCTKGDzFKwIikwTiVhwUmBOApaXKVgAYmhRh8QpFICs9QYiAAnFQgXZxkhfdR6rZ9Xgnd5fOLcIg0SARBNZGIyEH8RR0NhYwRiKmqDR6Ew2JweJSYWozNo9J5naZNDxLNY7I5nK4xmXnb5/IE8GEVBFNnEEpHUukwJlsuM8gUiidSptoR1auUGpIWovqd1ev1BuNhqNxpMSvwZrw5gswEstqsgSVzstdgcjvJTmQLldeDd7rRHp/nmN2DeD5mC+JAfj+WgASwIFfAFCEoRrbxGDhBFeHpdEbxgLFcQJYkyQpDcuigOlUUZZkyLZRkOUw7lcT5MABWFUUQHFSUqGlWVtAVOAlRVNUNS1HUID1A0jRNM0LStG00DtR1EJUYU3Q9MYkBxYN/VsQMfXzUNw2CEcfD9GxYwAJioRN6mYFNyDjdNMxwPBCDOD46C9EAK00F4MD4fQklrSsUloAB+HQwEEZQACM3wAH14YRYH4YyoF8ZSvQAdkRP0YADfAkEykNSDDNzaGjYykDMhMkysmgbMREy7OoLNHNzch81cph1E8sZvOrPzvDrLQUgwELeDCyKYrigYYESppkqoVKkDSgAOLKcrynTCr0kAMFKppyvMqrrLy70GswBzgicvNqHa4IPJuTAfPk5QButTkYBGsaovOWL4umpKUvmFTECWnFVs03LEFBgqirwN7dtMg7LKOxATIANlOpqLpalzC1uzr7p63zDH6gLzxoD7wq+3gfqmmaYDm91Aa9b00rBrTUY2mHgjJ4EWLKlHEeTGqkE6Jb8TdERoGzVs3F4OEDIJAQNGUXgAHIAAFBN1fVmFJRVlVVdU0HE9hzVVkkwAQvqVGQ+EkTRXgMB0EyHbepFcT6HmdAAFjxQkiV8ETmCQUBXOyuBajwCEQHxfEgA"}
import { transform } from '@studiometa/js-toolkit/utils';

transform({ x: 10, y: 20, scale: 1.5, rotate: 45 });
```

Builds a `transform` value from named parts, so a component composes a transform instead of assembling a string. `TransformProps` takes `x`, `y`, `z`, `rotate`, `rotateX`, `rotateY`, `rotateZ`, `scale`, `scaleX`, `scaleY`, `scaleZ`, `skew` and the rest of the family.

**The order is fixed by `TRANSFORM_PROPS`, not by the object.** Transform functions do not commute, so two components building "the same" transform from differently-ordered literals must still get the same matrix.

### matrix

```ts
matrix(props?: MatrixProps): string
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f53445804020f0bcdbf3aac439b46d22e6d708f64c205d77d4135e2fceb0d5cd","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvALbM0pdrUZZSELHAD8iXgFk5C2gAVV67trjz2YAOYAdMO2lYIpNDP2LKIKBBEJEIABiLrJuzLwAwgDKUbzyzGBw/CHulrQAdF5ozNb+yMggdMxOrLhUAAaVAFZw9qEGjMC8cCJsMAAa2gAM6QCsFM2tpQCa3X28AL7cANz2APRzqQ09/bxdA+trfRsb3PaV5SAAuhQFHGAA1l74aGjqiAs1ALRoEBCsF+xo6RaCUBLSGDZdKwIhzQTiVhwOZ+ODpG7SVgAYnqniOJxAFmYriQAE4qKUbGh8EgAGxUbKkaxAvCo2hec64RDrEAifDY5hiMh4iYUdDYJkEYjcil0BgBFgcLh8OnKEyabR6NLGNQ8cyWGz2RzOVxLTxUHx+PDBUihXjhaKxeKJZKmvUZLI5PIFIolMogA41OoeJRNFptTpbVb+kZjXqTGbzRaylY7NYbbbxtZ7MAHY6nEDnK5UG53OAPObPV7vT7fX7/CCA4Gg8GQ6Gw+FoREon3HDFYnGIXrkzMwIkkxA9ynU8UgOkMqxMgBMVDZHK55GZvP5ODwhBI5FF9CYKjUZEwfCVBhV6h+Qw6Wl4YEE0gARmReAAfXjCWD8SdQLyG/wgAAq+BgQY2l4SQ4gA3haHNWh2DhXgABEYH4ZhBFYNA4DiCBeHKABGcpMioDtxVJfpe37MkKWxEc8BDDoJzAadZ3ZUhORoRdcWXagBTXYVN2oMUdxMfcMEPH0Tzha04FYOQL20a87wfZ9X0Qj8v18H9/0AiSpPEUDQOJQDIOYaDYIQpCULQjCsK6PCvEIpAAHYe0JaxiSQbCWWHGkAi06T2johjWSYljuUQKcugmDERGgQVtRcNwmjpSYBFUaReAAcgAAXLAEgWYQs4BeN4Pi+Wt2ChNLZjAb00kaIDSkDGc4mYxJtI6bR3IjaYvCrZgkFAMU+zgCQwDwGoQAmCYgA=="}
import { matrix } from '@studiometa/js-toolkit/utils';

matrix({ scaleX: 2, translateX: 10 });
```

A `matrix()` string. Reach for it when a value has to be interpolated as a matrix rather than as separate functions.

### TRANSFORM_PROPS

```ts
const TRANSFORM_PROPS: readonly (keyof TransformProps)[];
```

The ordered list of keys `transform()` reads.

## Measuring

### getOffsetSizes

```ts
getOffsetSizes(element: HTMLElement): { x, y, width, height, top, right, bottom, left }
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"23f208cb3ef16b4c31e185372931cd3cf1404d2ca65251beea814b8cc9048609","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAOYw0AeX784cgMrsAXvEYxWMALYwwaRLwASAFQCyAGQCiew8e6nFytZvgAdMO31YIUjQZOTcVNHUtBCooCBEERBArGC5BUhheZildAyM0AHI4XgAjCFpMotZmDAhBYKwqkRgoXnY0Cl4Adzb8XhgSUgxeNFIsuH5A/V5JVuCsqB8ZtqKsprg0QKL2aUh0lsAUAi78ZmCAA1k0ACFasCh2MGkAYQ48gCUYMUZuU67a1haxp0yK1+D5IGh8PdpF0yBkRmMJqRDFAAHS8R4QQJ3MAneCZdLDfAZIjsGCdAJBQodLiEk68QwQ6CFFE+HwAQV4WDSGXSzCgpghGREbD0pGmnTARUFnOOKlmvGOWBwktaYBRlGozGkCWQyBAHDAAGsNfg0GgsHBEAB6K0AKzgAFoNhBWIa2ij1oI7hAGcwUbAiFa6uxWHArfE4CjTfpWABiC4QJThOCeBAAXTTVHWzCCSAAnFQ9A8IUgAIwAFioaBzFzwFzCHiiGoNuEQAAYqCJjqMxGR8wBfCjobCtgjEPtVugMRIiSTrEplVxJxvwDXZ3OIADsHf1RmkJcQAGYqzW5HhSrRm/dWwAmTvd5i98iIABsg+HODwhAGGpo9CYbCcDwIQKMuESpjojh5KYli2A4uTOEu7jgVEPh+BSwT1mBkSrjEcQJEkKRwNymTZFBxiFAu5Q0lUNR1JyjTNLMHTdBCfQDEM8KSoiUxLHMtyLFIyykWsGykFsOyBExhydMcZwXNcwjYk8LzGO8nzfL8gj/KRcBAmK7CgmA4KQg8MIElx4yTM0aIYli9y4isFlErwJJkhhVIVLSwQMoQUDMqyYAclyBK8vyhJCiKwIQBKUouVgsoZG0CrMEqRhbGqv5ajqeoGsaVCmualo2vaTqYq67qet6vr+v0QbiKG4ZwJG0ZxgmYEpk2GZZtWG6bi+hZ7geFYnqQtaJFhyE4dE+rXkgd4gF2OaPjQz6lje77UCOX7juQk7/okRA5rwsQiIITgmLwAAicTnXkGqnQRABUT2nN0twxf6t0XacL28OkaBpCqzD/TA/CwqIcIQBFJ3fXkvCzsYzDXi09ww+9sSdCyYA+MgVhXQAcrw7zg+kkNpowhUWtaVoBroEA4KQKL6BAGghlUKKBNItP4VaADqMDFFabIAAoAJL8/cmM82dF3cGuvXTnmpaDcW+BIAAHKN40gKdd3GFeYC3vey1PvNm6bZgn6JN+E7UFOTBYKQDNkJgfA3bLeQoqUUAYDB1j2ORDB4fEeAWC5L2nB7+toN70AYL9T2cs7jOYKDTvwHkcUZAAPD7GAAHzTGKOf8KMhjhEXkCwNM/Aw2dpBk8EesXR0gS8GA2msCCHfQ8RXZ9EHfS0Ow6yRoFeOE8TYMQ00FNU8VtP9PTjPM6z7N+lzMthgLQuixL0cXVa+fyz1ObTqWbY7kW+7q4glaamNZ6JPnhvG4tD5m0eb6Zot0CjuhQIwRgAgQbChPE/YBDOymPkAAAlVCQvo7SOmdBVNA9UQxwHyAAbkCojecF5eAAF5QHYQgi3L2J9sEal9EgUAU50oSDAHge0IB+z9iAA==="}
import { getOffsetSizes } from '@studiometa/js-toolkit/utils';

const box = getOffsetSizes(document.body);
```

The element's box from its **offset** properties rather than from `getBoundingClientRect()` — so a transform the component itself applied does not move the measurement.

That is exactly what a drag or a tilt needs: the layout box is the frame of reference, and the transform is the output.

::: tip It is a layout read
Call it from the `read` phase — [`$read()`](/api/instance-methods.html#read-and-write) — so it batches with every other measurement of the frame.
:::

## Applying

### setClassesOrStyles

```ts
setClassesOrStyles(
  el: HTMLElement,
  value: string | string[] | Partial<CSSStyleDeclaration> | undefined,
  method?: 'add' | 'remove',
): void
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"ceefaf680c4b369fbd75d7e2443e11c6600fd3d198ef614b9239629ff54f2590","data":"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="}
import { setClassesOrStyles } from '@studiometa/js-toolkit/utils';

const el = document.body;

setClassesOrStyles(el, 'is-active'); // a class
setClassesOrStyles(el, ['is-active', 'is-open']); // several
setClassesOrStyles(el, { opacity: '0' }); // inline styles
setClassesOrStyles(el, 'is-active', 'remove'); // undo it
```

Applies a value that may be **either** classes or inline styles, which is what lets [`transition()`](./transitions.html) take one option in both forms.

An `undefined` value does nothing, so a caller with an optional state does not have to branch.

## What is not here

`addClass`, `removeClass`, `toggleClass`, `addStyle`, `removeStyle` and `animate` are not shipped. `el.classList` and `el.style` say the first five, and time-based playback belongs to the separate `@studiometa/ui-motion` and `@studiometa/ui-gsap` packages.
