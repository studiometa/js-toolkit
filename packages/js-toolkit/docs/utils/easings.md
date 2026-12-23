# Easings

```js twoslash
// @twoslash-cache: {"v":1,"hash":"a956aa16cb3fd8352b972adec18a93e580a7ae6d888f1889d826ef650f2d04c3","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpeMLjACSYAPIBXNAGE5AI3b9EvAKJd2YAOYAxOWH5p2QgDph2AWywRSo8XCmyFytf0ogoEfgiIIJ7qYhIAtHrhEAoAdD5ozPqByMggHGAA1j74aGhYcIgA9EUAVnDhaBAQrJnsaLEiclAWtjCJsbBERQrsrHBFLnrJsbm2rADELjB6MWj8quogALrLVCLMTkgAnFSsMAZo+EgAjAAsVImk+u1409LySovee3q4iAAMVPz4m8xmZB2AF8KOhsO8CMRAZc6AwgiwOFw+IJhM4JI8AIpyZhQTQ6ODDYymcxWGz2Rxo1yY7FQHx+AJ4LE40jMcz8MKuaJxBJJFJpDLZKi5fKFErlSrVWr1RpoZqtdrMTowbq9fqDXQGOCjNDjKYSOYARxpKzWIA2W0QACYAKx7A76I6nE6XTY3OEgabUnE+DLvL4gH5/AHkK3WkFgnB4Qgkcgw+hMNicHgcmBeqCMLCkCD6UjwQq8MByWwqMjcTSF4tkax2BxOFNpun+QIgJlQFlslNcho85JIVLpPSCgh5ArFMoVKo1OoNJotCBtDpdHrmNVDTXa3XTQ3G1brK5wgDsB7th2OiBOzuortuQU9ClbPreSEt31+LODSA+QNNglgeBrFK8MAKYPB4zwUPW940rwQK8AAZlmti8AA5AAArO8qJOOEpTvUy59HAyEANzWNYd5oK2jAfLE1rcERvAlLw1EHtaPgLswSCgLCBwEkIeDlCAQJAkAA"}
import { easeInOutCubic, easeOutQuad } from '@studiometa/js-toolkit/utils';

easeOutQuad(0.5); // 0.75
```

An `EasingFunction` takes a `0 → 1` progress and returns a shaped `0 → 1` value.

[[toc]]

## Choosing one

Eight curves, three directions each. Every `out` and `in-out` is derived from its `in`.

| Curve  | In                            | Out                             | In-out                              |
| ------ | ----------------------------- | ------------------------------- | ----------------------------------- |
| linear | [`easeLinear`](#easelinear)   | —                               | —                                   |
| quad   | [`easeInQuad`](#easeinquad)   | [`easeOutQuad`](#easeoutquad)   | [`easeInOutQuad`](#easeinoutquad)   |
| cubic  | [`easeInCubic`](#easeincubic) | [`easeOutCubic`](#easeoutcubic) | [`easeInOutCubic`](#easeinoutcubic) |
| quart  | [`easeInQuart`](#easeinquart) | [`easeOutQuart`](#easeoutquart) | [`easeInOutQuart`](#easeinoutquart) |
| quint  | [`easeInQuint`](#easeinquint) | [`easeOutQuint`](#easeoutquint) | [`easeInOutQuint`](#easeinoutquint) |
| sine   | [`easeInSine`](#easeinsine)   | [`easeOutSine`](#easeoutsine)   | [`easeInOutSine`](#easeinoutsine)   |
| circ   | [`easeInCirc`](#easeincirc)   | [`easeOutCirc`](#easeoutcirc)   | [`easeInOutCirc`](#easeinoutcirc)   |
| expo   | [`easeInExpo`](#easeinexpo)   | [`easeOutExpo`](#easeoutexpo)   | [`easeInOutExpo`](#easeinoutexpo)   |

## Deriving one

```ts
createEaseOut(easeIn: EasingFunction): EasingFunction
createEaseInOut(easeIn: EasingFunction): EasingFunction
```

Every `out` and `in-out` above is one of these applied to its `in`. Which means a custom curve gets its whole family for two lines:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"59fba6dcb054e125b3c9770644ff139eef059cdeed215cc36173e8051181f189","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEaRjMaAUS4wAkmADygtIzlxVYRLyVx2YAOYAxYWIlhuh46cvXxkgDph2AWywRSaaVl5GGN9TQYqKAgRBEQQACkIU15mKV0YAFpkoVFXKQB3djR8XiK4Xi92UlI/Cl45ERLiMl58Nn5eYpheLBqzWTg4ADpKamYzWORkEA4wAGtR/DQ0LDhEAHp1gCs4DLQICFY5oqG4NEEoCS8YNGYh2CJ1rXZWOHXdJ2Glr1YAYhk5DR0qYIFoQABdcFUM7MfxIACcVFYMHMxSQAEYAKxUW6kMw3PAA4KhNThUazXCIAAMVEasOYYjICIAvhR0NhKQRmuQcXQGHEWBwuHwcjZJIFASFlOEdMo1A4uE4rLlbPYjIrzMqxWAPN5fP4JcTpWDItFYiAALJVGqkFJpZRZKSivKlMD7UpocrpDKggIiUFushYWFoEY48aTaazBZUJYrNabHZ7A5HE5nC5XG53B5PcSvd4aiZDb5/IlA5S+iFQkAwuGIABMADYkSizGjEOiAMzhvEEuJlqV6MlI0yUmkgOmkBk0cgNxus9k4PCEEg86h8phsTg8Toc9UmTUuWy8AC8vEYvQg/Xga14YEEXgARmQ+CeAHx3h/P0i6nx+AKOIeKqSKMUQxHgAAqzBzPAKQ9H0AzlM+aD5DAKK8AABlSGF2lAmHohhdSpHAqGkOUqT1MoeFEGwgjdMkxTyLwU7mDAYY1ri/IACzNjMrbtuiXE9vi/IgIBzjAWA5Kjkg46TtOTKIDxC7UByy7cqMND0ISkhnJRehqAAQgycwKgeEnaqMtb8uiVIAOwtqi+AYuOuIiXg6RGSZ0lgJS9a0m0U6MrO85sqpS5xCuTK8tpApbsKu44PuSpHuKZ4XghN6GPeT4vqeH45d+v76gBhZankoFmpB0Gwcw8FXohvDIah6FYThqR4RhBFEWAJFkOR9p6NRtH0VIjEBCx+LsdZGLooifFORiQljL2onieVtg+X5AX0sFGIABwqZgEVcqumkbgKwZTtcM58Je16DNlX7RRxIYYp2DkLW2zmIPtwl9iA92IVtSD+ROgUKbOnahYunJRWuWmiRe9I3XlQNZZ+uVrjNHaYuOyKLb9/2iejgwgw2O1BTOSBcfCR1qZFGkxUjV3MKjpB3Zlj2Y9+VmcRijboo531IH9K3uXEpMICOvmg5TkNII2VL0yd8PnbFIDI9dNxo1zt6FS9OPonZ80EyLRPiwDUvk2D8l7YgdmHWFx1w0z64a/6vUBOk4TGSIpnJUBlnQvzDZUt2X0CULluiT7Wh+zGMwyUp8v2zD4Wu2dzObkKO4DqEMqeQYgcWXkarralOqeH+Br58aEQgGB5pWtUfh2vpmTZJXrrumUHc+lo0gBjOV2hppEZIFMSfzIsyyrBs2y7PshzHKG6aXBAN3ZjAjzPPmHzmF8aA/P8QTlnolaQiHb0NsbwsCRHbkA3XQ4mtPlLLXb1NhyrmcvYjOkvYdy8v7MyKVJJ8xvvWTs0czYCVcrCCWIAi4J3Jp/CG9tOxcV/upLO7tRKez0kXX2JkwFBwqtfOs9Y8b3x+l2YmHk5QaHjt5GWlJsTg12t/dOLtcH/wupreKecz6DjCFoWUBli4V0kuXMqldir/kNIoJhw5G5VTiIkZIFFvRd0krwQoxQPTlEqK3UgdQGhNFXK0donR8DdCluxW4ExJ5RlMInOM89ExLxTKvU45wN5b3uDvXMLw3gHyLCWU+kpgSQDBFfV6VDGy8TgXQjhT8CEiJJMwhuFIkAcK/opes9YcGMzwQA/sulvZMITmQ0um1KH8nrPtMGKSXIMLiCg1h788mp2/p2Q61Z/SwDwHqRRwAlGiNJFoOoL8YDhDqC7EuG1xTMgEDULwvAADkAABdemZbiL2TCvIoITXibIANweA8IQqpkialLO7ulKWr4PxS14AAKnqg9conzGD1iGHZD5XzGoZF4OiAF3BLlVxuR3Eh/tTwTILuIzp/tIXXMqcA7JCcEWzKmdoFFcxIWjC3kgUAfIUQmBAnET0IBmTMiAA==="}
import { createEaseInOut, createEaseOut, type EasingFunction } from '@studiometa/js-toolkit/utils';

const easeInBack: EasingFunction = (progress) => progress * progress * (2.7 * progress - 1.7);

const easeOutBack = createEaseOut(easeInBack);
const easeInOutBack = createEaseInOut(easeInBack);
```

That is why only the eight `in` functions are written out and the other sixteen are derived: an `out` is an `in` run backwards, and writing it twice is how the two drift apart.

### createEaseOut

```ts
createEaseOut(easeIn: EasingFunction): EasingFunction
```

Mirror an `in` curve into its `out`.

### createEaseInOut

```ts
createEaseInOut(easeIn: EasingFunction): EasingFunction
```

Compose an `in` curve into its symmetric `in-out`.

## Using one

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b8a037c46416bb34c24294bbce3764d2264b57b2184fd766128742b9ee4b7670","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpeMLjADyAVzQBhaQCN2/RLwCiXdmADmAMWlh+adkIA6YdgFssEUqPFwpshcv6UQUCPwSIQrlTEJAFoIWQA6DzRmHV9kZBAOMABrD3w0NCw4RAB6HIArOGC0CAhWZPY0cJFpKFMrGGjw2CIc2XZWOBzHbVjw9KtWAGJHGDC0fiUVEABdGaoRZnskAE4qVhhdNHwkAEYAJipo0h1GvFGZeSn3de1cRAAGKn58JeZjMlWAXwp0bHuCMRPkc6Aw/CwOFw+AAzQzGUxgXgbUhYRhWbRqMDSKyKMgUXhWZi0THY3GkfGkZgmCAknFkbi0skWay2exIshYDxeHx4ACSYBoKLKVJgvGYvEp1N4uLQAHcYJteHKINKwmAoHBIkcYnEEklUlR0plsnlCsVSuVKtU0LV6o1mM0YK12p0coTtv00IMhsjOXMFscwfsAMzrTY6bZIAAs2pOZz8vo8SXuTxALzeH3IiBDPz+ODwhBI5BB9DwsKM1MRtjglQRAEE0IwsKQIDpSPBsmKwBgGbwsXTiyBFstEAB2UdhrY7RC7VPHU5gkDV2tCBtJu5IQ5p16UzPfX7Uf4FoGDmil8FYN4NQV8Zut9twTvMbseYdggAc78nEenX+oSwXPA7zbDt1zAe4t3TXdBU3B5c0PfM/ELYFqFBJg2E4Hh2RRNEMT7Uk8QJIlGUIyVTBI0he37JlLBsOxRETKhuV8EB+UFWxWBFMUJSpUxpUaeVFWVVVDA1LV/1iJB4kSbQDQIDIslyAoihKMoKiqGo6gga8HRaNoTFdd18E9b1E39IdAz2B41kScNI0QGN/zjRdGJk8CkFDbcMxgxAVngzBEMBIsojQ8EMKhIInEuAJ+CbFsQMfCiqII0hmTotkLhca4uW8FiYsimBQgiKIdSkvVZLSBSTWU801KtTS7SaPSXS6HpdE1AZhlGcZJjcWZ5gspYwQOLcNinPYt3neMQEyq4+tudzEE8qD3h8/Z9n8o8kJPELzxAJsr0aeleGAh8nxfAMhr2YMAFZv3sv8psXU7QIW+5lp3VbPiWm6vgGwRYDwFl6N4YACui658V9Xgvl4aEWysXgAHIAAEGu0+0atUy00H0jo4CRgBuCwLHLeEhBOiAa0rBs4vvDs+GACxeAlRppFIRFfUYJ5eCjB4edmmK6YSnhuGJsAvg8HSkFAUFNhrIQ8EKEAvi+IA==="}
import { easeOutCubic, lerp } from '@studiometa/js-toolkit/utils';

function positionAt(progress) {
  return lerp(0, 400, easeOutCubic(progress));
}
```

An easing shapes a **progress**, so it pairs with a value that already runs `0 → 1`: a [`useScrollProgress()`](/api/services/useScrollProgress.html) subscriber, or a `map()` of anything else.

## They do not animate

There is no clock here — an easing is a pure function of a progress you already have.

- For a value chasing a target frame by frame, use [`damp()` or `smoothTo()`](./motion.html).
- For time-based playback, stagger and sequencing, use the separate `@studiometa/ui-motion` and `@studiometa/ui-gsap` packages. `tween` and `animate` are not shipped.

## The functions

Each takes a `0 → 1` progress and returns the shaped value.

### easeLinear

```ts
easeLinear(progress: number): number
```

The identity. It exists so a call site can name "no easing" rather than branch on `undefined`.

### easeInQuad

```ts
easeInQuad(progress: number): number
```

### easeOutQuad

```ts
easeOutQuad(progress: number): number
```

### easeInOutQuad

```ts
easeInOutQuad(progress: number): number
```

### easeInCubic

```ts
easeInCubic(progress: number): number
```

### easeOutCubic

```ts
easeOutCubic(progress: number): number
```

### easeInOutCubic

```ts
easeInOutCubic(progress: number): number
```

### easeInQuart

```ts
easeInQuart(progress: number): number
```

### easeOutQuart

```ts
easeOutQuart(progress: number): number
```

### easeInOutQuart

```ts
easeInOutQuart(progress: number): number
```

### easeInQuint

```ts
easeInQuint(progress: number): number
```

### easeOutQuint

```ts
easeOutQuint(progress: number): number
```

### easeInOutQuint

```ts
easeInOutQuint(progress: number): number
```

### easeInSine

```ts
easeInSine(progress: number): number
```

### easeOutSine

```ts
easeOutSine(progress: number): number
```

### easeInOutSine

```ts
easeInOutSine(progress: number): number
```

### easeInCirc

```ts
easeInCirc(progress: number): number
```

### easeOutCirc

```ts
easeOutCirc(progress: number): number
```

### easeInOutCirc

```ts
easeInOutCirc(progress: number): number
```

### easeInExpo

```ts
easeInExpo(progress: number): number
```

### easeOutExpo

```ts
easeOutExpo(progress: number): number
```

### easeInOutExpo

```ts
easeInOutExpo(progress: number): number
```
