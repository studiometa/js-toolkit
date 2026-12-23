# Timing

```js twoslash
// @twoslash-cache: {"v":1,"hash":"8d2c998a404360640f1be055caab2811c46a9517f022767c704fd9509b899374","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvWACMIwkTAA8AQVIBzOLzo0wULcIDWkAO5hkAXQB8jfmES9GAOhfMNcB2s18AvFd5EEOxQFNIwrMwYAPwOYIIAtjJk3A7Oru6e7r7+gcEAOmDs8VgQpGhhcgq4VFAQIgiIIAAi4ZG8zAIK4pK8wuKsvOzlcGgQWFpJ7GDqvCJsrDBQAqW8aPgwvOrsJFLx7KwccDAikvpOBQDyYKwYq+u8ESOz8wDkWm7qCTBgaO+kG4IjlAnJRqMxNEhkMgQBwwIZQfg0GhxogAPSogBWcAAtKMIKxDEMnCNBFAJPEYGhmE5YERUYJ+nBUeI9tMnIj4qwAMSyeSiXAWCxUEZuBiIACcVAW0zWSAAHFQqRpKXheVVQbDcIgAAxUET4NzMMRkJDigC+FHQ2C1BGIJsVOiYbE4PE6om6uxg8Qgqnc2no330vEsvAAPsHDDAMA4jKYwELeAA1NiCGA2OypFxOD4eXheV1+JMpmApXgAWS9PvzoWTrFTVgKRRKZV4FO9oNq9TwAGEjfcOkJ3RIwG9eP84IJWOUcKR2hovj9Qn19qt8UtRstlWgQYrwQ0oSAsIb4qC7LwACr3QdiYer1uV9hHJy8ACS5Spka0kg2HwXaFCKyQGAMAgkK0KwvCVCIsiHjoliuIQPihLbiSZIQBSVI0jAdIMvsTIslM6jsmgnJcm2EAgIKwpKmKACMkowt86iyogAAsu5bng5EalMWq6iA+qGsa5CIPRFpWjgeCECQ5AOvQTocFwfDXh6dykBASILL6mj+roQaxhAZiWOm9iOFmOaZN4vCFrkIRhBE0SxAkSSkKWaTZhkeZZNZORBFAjbFKU774OpmnVCAnYNCAABKwjtG6N49Mw5Tek8kiKLwM6bNs3ytvshzHKccAAVIawbAszBktM2hQOoIEFCozwHIMYBwMEGxlbwJhTLUJiDFoUDqVgOB2ZA5SwPwZD/MCoJUhCKDgVMkEEEiKJwTieIEkSqHkpS1K0vSjLMkUhHEaRayhWgCyUUKIAimUSAAEwAKxSkxLEKmCnGNBdGlXeFmpIPxgmkEaNAiS94nUNaUl2rJ1COo0LCKa6Km3iYzBDIwsAOTEvBxIkyQOAACupexHEotkNoUgUthjQwdnUUXRfA+IkO0/Dg3cGxbDseUHI+hV6HAO5gvNB4QQiq2wZiG2IVtKFoKSu2YQduGsPhJ1shy3L0wwVF3TRSAAMyvYxMr4Eg7FfXVYogHrPHAUDeoGqDwkm89Zq3ScsB4E2QW8MAFR8oooTkaEv1haEeu8GaAhk7wLwAAI7ehe2ywhSFDIdeEvAA3KCGHMEgoA6N8bWSHgWIgGaZpAA=="}
import { debounce, memo, throttle, wait } from '@studiometa/js-toolkit/utils';
```

[[toc]]

## Rate limiting

```js twoslash
// @twoslash-cache: {"v":1,"hash":"72703f480a0f8ef58df5091f6d3c43265a559834e005fd41c8ea143073936ef2","data":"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"}
import { debounce, throttle } from '@studiometa/js-toolkit/utils';

const search = debounce((term) => console.log(term), 300); // after the last call
const track = throttle((y) => console.log(y), 100); // at most once per delay
```

::: tip Not for scroll, resize, pointer or frame work
The services already coalesce: the scroll service batches its events into **one `read` per frame**, and the resize service is a `ResizeObserver`. A `throttle` on top of that is a second, worse rate limiter.

Reach for these for what the framework does not own — a `fetch` per keystroke, an analytics call, a `localStorage` write.
:::

### debounce

```ts
debounce<Args>(fn: (...args: Args) => void, delay?: number): (...args: Args) => void
```

Runs once, after the calls stop.

### throttle

```ts
throttle<Args>(fn: (...args: Args) => void, delay?: number): (...args: Args) => void
```

Runs at most once per `delay`.

## Waiting

### wait

```ts
wait(delay?: number): Promise<void>
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"a320393e5a72909d9f577e0a74a5276b39ce7a203aae3990d8f3f8b50ea04393","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAO7N2aRrFbMMAfkS8wggLYAjMtw0AFUhG3s4MADxEI7KAD4AOmHbasEUmhlyGVKBAiCIggAErwEKwkvMz8NKS8aPgwvADm7CRS5qwcliKSUHAAdJTUzKnByMggHGAA1qX4aGhYcIgA9O0AVnAAtGgQkXXyRXBoglAS2jBozEWwRO2C4qxw7eLmYKlFTdqsAMSy8iAAuidUY8xeSACcVKwwW0lIACxUs6SpM3hHfjXsYFwiAADFQRPgrswxGRbgBfCjobBAgjEGHvOgMEJCUTiSS8LDMQSWRiGXgmMwWay2ewOUqXa6IABsdxqj1Sz0QAFZ3lcvpiQASibh7gCgQAmMEQ0hQ+JIACMnPhiJweEIJHI6PoTDYnB4PnkihgyjUGi0egMxlM5ksNjsjhcbg8Xn1fwCQTw4TgkWisXiiWSaQyj142VyMHyYEKJR5FSQVX+9UazVaHW6fQGQxGYwmUxmcwWSxWaw2AO2uwOv1O5xA9MxAA4AOz3Nkct5lT7fEKVkWApAAZklkOh5EQddh1fysDwjs83mALt4sIEVt4AHIAALZyZmPNp/qDVjDNCF9irVcAbhcLi4GFEAmEYgkUkFxL4wBcvBivxdjD7wOB3CXmAsKlNMsxIKAGKPHAT54D0ICwrCQA=="}
import { wait } from '@studiometa/js-toolkit/utils';

async function pause() {
  await wait(300);
}
```

`await wait()` with no argument is one turn of the event loop.

For a frame rather than a timer, use [`nextFrame()`](/api/scheduler/nextFrame.html). For "the framework has caught up", use [`whenDOMSettled()`](/api/dom/whenDOMSettled.html) — a timer is the wrong tool for both, and the reason the [test helpers](/api/test/) exist at all.

## Memoisation

### memo

```ts
memo<Args extends [] | [key: unknown], Value>(fn: (...args: Args) => Value): Memo<Args, Value>
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"24317aa1a889584585d9df6590211af45523aa5f20df6b90c3f2fd517314262e","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvALYxpEADwBBUgHM4vOjTBQNyALq8APr2QBrGBkS9hZyAHcw+irwBqbQTAB8jfmGuMAHTBzGpw1irqfAC8Xm4eMNzWALJyipFwLu6snl4AOmDs0lgQpGgyaZQgUBAiCIggAMLMIvgwvMwCwmISYADkGqTwgqzlOKQdaoKyYGguwuKsvGgQrFDLEAKlqjBogVVozOpIyMggWKHM0lV+vAAqbV2i4pIbFfLscDCBvACS5YcLBpJO1QqppjBZi5SrxIGBviBnGcOGAzFV8Gg0FhwgB6HEAKzgAFoVqszOw9nA0IIoBJZIdArAiDjBIs4DjxNJ2GBVIEMdJWABiWTyRHOEBU0IMRAATiorEhqjQ+CQABYqIc1Ls8CKIFUUbhEAAGKitS5iMhIGUAXwo6GwhoIxEtGq0eBEkipmloODAcHYJBSaQU5ks1lsDicLmYYAwXiqkrKSAAbCaQAqecqrRqwdqGnRff6SPruYaAEym/DmmjkRDJ232nB4Qgkciu+hMNicHjvRShqw2VGR5wdWM+PwBCwDiMQRwxOIxjBJXipeQhqfhoezqOjuMFIolMq9qo1Op4ZqtUFPHqSAa8IZwEZjMiTcEzOaDxYbNZvfjbXb7DmxwoGcFykFcNxSA87RCM8vRvLqnzfH8ALMECvAgq+EJQhhExwgiSLptyaJUBiWK4gSxKkqw5KUtStIQPSzCMjAzKsuwrDspy3K8vyQq6mKVCJtKADsFbpoqWaIOq1C5tKIACfKpZIOJZrgRatYAIwABwNtQDrNs6bbUG6DSMGBVy7GQfAboOdjbgmmqidp8qSSqiAAMw5lq8lTiW8IqZW1aWogZaqnpmBNg0LYuiZHZmRZ9LWbwtkzo4jlSkg2nJq5mbuV5sk+XgflKQFoVBepNZIB5ZYRQZ0VGQcpkgIuGVJrKaYZkq7kuYVOzySsADKaCkDx/nlhVLRVZ59Z2vpUVOq2TXxS1sZtdKmlGppuXdSm3n9XgQw4MwDClRNIBqVNIWqiJdULTFxk0CtHp+uUBaQkWMBBvIBSMKlW5zrwsS7utSCaZpMldVJcp9XmIDvX6Aa4GdaqTRpSBGndjoPct8kvV6COfd9EC/f99mA8DrVCU5YOquJUPuTDmoHfmPofUj41IAArGj02Y+KHqwHgB6lOUwC9rw1oCKQjG8H0AACVI0nSuzMJRJIQGSFIsmyfQANwFAU+NvWziMkEDvaMH9ljzilliBENI08Yw3CBEdMAnYwZbcNwBtgAUhNI4wfTMH0vu8HivAesUrIwFAAem59weh+HkciC0bRQFUTFIKAWjs5IeCEiA1rWkAA=="}
import { memo } from '@studiometa/js-toolkit/utils';

const expensive = memo((key) => key.toString().repeat(2));

expensive('a'); // computed
expensive('a'); // cached
```

**Zero or one argument, and that argument is the key.** That is the whole surface, and it is deliberate: a memo keyed on several arguments needs a key strategy, and a key strategy is a decision the caller should make visibly rather than inherit.

It is what the four memoised [string converters](./strings.html) are built on, and what memoises the active breakpoint name for the length of one task.

`cache` and `memoize` from v3 are not shipped — this covers the one case core needed.

## Placeholders

They earn their place as **defaults**: a parameter defaulting to `noop` removes an `if` from every call site, and one defaulting to `noopValue` removes it from a transform pipeline. Both are one shared function, so a default costs no allocation per call.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"c348afadd27609ad7f034937fddef54b32a9559553923af4f22c531bca4b5d71","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvSBCyNuiXkQjsoAHTDsAtlgik00iLMogoEEQkQgAIhENp87MAHMKvAO75mNEqV7sDdjheETZWGCgPAPwAOhM0ZmdLZGQQDjAAaxN8NDQsOEQAekKAKzgAWjQjVgyAmLg0QSgJLRgEmNgiQsFxVjhC8S0nZxicrVYAYhksEABdWaoG5n0kAE4qcJcHJAAWKgTSZza8aZN03EQABioRL1JmMTI1gF8KdGwLgmIn/boGKxYHC4fCEonEkkMsgAamxBDAADwAFQAfIwiLCYIpEQpeIiNNpdPpIVgYaw4SYzBY8AAlNqCUhSBwwJQY3jCNg0UgRRRM/ywMDiTC8CD8XjMXhoe5gOD8PRaEJeJxxfaJZKpdJZKg5PIFYplSrVWpoeqNZoQVrtTrdXr9QbDUZocZTIxYdFk3DzRYHf4ARgArBsYFt8GsVYdjlZpqTyRsnBdriBbssHpykP7Xu8cHhCL54n88CJJA1hWBbGBMbx5LwALzIpQqKAmJYrRAAdh9geDSAAbGGjv8QJIy7hY+WkAAmG53FNPRDdjPUD7Z77kX70JhsTg8ATCMQSKTTeSKZSqfE6PQGU5USmWGx2SAOYZuTzeGC+fyBYKhVjhSLuaLKtQqpICkaROJqBC5PkRSlBUVQQDUdQNE0LRtMwHRvta7B9AM2j2mMkynJ6IDNv8AAcCabM42yIHsQHhgOV5gWOiCTom06POQiDpm8i5ZlYOY/NQ+ZWIW0qBPygoYIoSKom6cJYnwta4k23ppuOdFUTRZF9hGICqEGUlnHGSAAMxTsmnE9gumD8V8uZrgOgJbiCu7ggeLrRgiKJohiilYmehKXp5GIUuYt60o0DISvgzLycy7KsJy3IxcyBkCgEGDCqK4qSsw0qyqQ8pJkq8TASg6rgdkUG6rBBoIUaJooeaaEYV0PTYbaeEuA6TrTPFcwLCRancaZAZpEG1Ehog6z0f2Jwhe6xkseZ7GWam3Gts8Q2FrAeAEhevDAMSbhRqyzwCKQ5q8AA5AAAshZoWswdXwYhaBYX0N0ANwaBoYnFkOkjMtWxLfbwxRiiEYQAEYPBkMXeLwZjwPYjguP9RYSYZmU1sSXng5DuVSjKcqIwYSYuKjD7o84JjPUgoB/EGcD7ngZQgM8zxAA="}
import { noop, noopValue } from '@studiometa/js-toolkit/utils';

const onDone = noop; // a callback that does nothing
const identity = noopValue; // a transform that changes nothing
```

### noop

```ts
noop(): void
```

### noopValue

```ts
noopValue<T>(value: T): T
```

## What is not here

| Not shipped                    | Write                                                      |
| ------------------------------ | ---------------------------------------------------------- |
| `nextTick`                     | `await Promise.resolve()`                                  |
| `nextMicrotask`                | `queueMicrotask(fn)`                                       |
| `Queue`, `SmartQueue`          | the [scheduler](/api/scheduler/)'s lanes                   |
| `domScheduler`, `useScheduler` | [`defaultScheduler`](/api/scheduler/defaultScheduler.html) |
