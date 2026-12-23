# Motion

```js twoslash
// @twoslash-cache: {"v":1,"hash":"7dfd1a05eb5698a9a8fba2050d2a4f9971d4091113e32177f0d0b8aa9d4b115f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvKMwC2WRmmakA5jDQA1NoJiJeYQbIBGZCrxGDSpGGE3bd+wydJn+zMRFJ6Dx07xiszFhwMFDeTn5Y1iLscBJgAPzhvqTcyc4AOmDs8p5o0nJYlCBQECIIiCAASuqWUmj4MPp0+eKyMAC0RlyhBfK9RPa8zGBQvHBgQbwA7uwN7FIABlEwMXGSiwB0xUoqFcjIIBxgANbF+GhowYgA9DcAVnAdaBAQrCdzm3BoglAS7UpNrAiDdBOJWHAbrIIOJJJsLrJWABiGTyEAAXXRVG+ygYiAAnFRWDYVA0kAAWKhKVTqPCoopEha4RAABioInwyncNHIBIAvhR0NhmQRiGQdi0mGxODwBMIxPFxtCYfgACoQRg40hoJKOFJmCBYWFgOC6gDKyoa6oA8kb4jw9BbXlaILxGABqACMvDFpFYEGYUG4WRyWDySudaogxVK5TwTpVw14g1YOl4L2myjGzHTyjU+VmDR9YCacE51jG/FIclLgiMcBEpHYdrhO2YeyQByOCzOVAuVzgtweTxebw+aC+Pz+EABzCBMBBYPYEKhMPi8LQiKRcEtF2jmOx1LxnoArESSWTEAAOKl52mVHeR9XFY7MtkgDlcsTixCngVCnA8EIEhyCpSVKhYDguD4IRRGNcYogWFRFDvOxUwcHxnDMCwrBsNCdHSPwcOsWwNACMo5gwQiXH8QJglCaiDRbE1zUQsAVFtY0HV4ZAUwIvUsOTciYkwaj0RDXJtQQpt2JjMoKhAABBKBBlEJoczgNiVF4IwMFooIQjGWRlw4EIREkKA4BmOZ8AEdhaFCMwjAgYRYDGOA62+GBgk2XgzXEfh+BLOARwgDpZC4Kzq1hXhYnMQJ+krTxxiUIxl0ozYsiyGoflIE100afxaG5XMaXyEYxgALzIV0SH9ES9MLfAFl4ZZolieItjbDsUEOY5ewIS5rjuR5nled5Pm+X5/nUOdgVBcFIWhY0Ny3TSZJUDEsRALU8QAJjPI4L3wJAADZbzKvB1qQl8mSQd9P2rb9eQOvltvM2A8FDcNgD6LAzEfFV1QBrTeD5ARSBnXgAHIAAEpunWdhzGsc5gW5c4GhgBuYpZyQUAWhsdYwDwR4QD5PkgA"}
import { damp, smoothTo, spring } from '@studiometa/js-toolkit/utils';
```

Everything here takes a **time**, not a frame count.

> **Decay is expressed in time, not in frames.** `INERTIA_FRAME` (16.67 ms) is the reference of every factor.

That is what makes a factor mean the same thing at 60 Hz and at 120 Hz, and it is why `damp()` takes the elapsed time as a **required** argument.

[[toc]]

## Damping

### damp

```ts
damp(targetValue: number, currentValue: number, factor: number, elapsed: number, precision?: number): number
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"fdfed9474c81158c6038fad9525451015c205578da91903bc5bc72ae0ea2925c","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AbGNAAgGMBXU0mMNRKzCcAtgCMylEHDQBDUg0QAWKszABzNPiQB2KnNLqWeLjz4NVASzC5EABirt882exrllAXwrpstgsSS+nSKIMxsBkYCQqIS5FQy8ooATACMqnya2ogAbPryUXiRxlY2SOkgTi5ukl4+1H54hCTx1CF4ABSyjJaycACUrJxwMABKsgBmHf2C4xMAymREluwwADpgliJYEApDI3NSUBDsCIggAKojrFowrHBOMFCczKQAtGKuANZPrBOkshEdxGpGWqwAdKxRixuDYoH9OGA3JYIGA4KxSIjWNYbvg7gB3UiWGisLDOEbgqRydRnZDIMLWL5SfBoNBYOCIAD0nIAVnA3mgIBBGF9ieCZJwoCigXJwbAiJzZFhLJyQWD4JzhmNJuCWSJGCAALqGhIGRQAZjyYUyWiQVuKoS1h1KtnNjmcAJqHjs3l8OCagVaNHonRlhCgg0WoJWMAAPAAVFZfAAKpAg7IorCIEEs8IAPlDJtCwLBSAA+cWcMQPIkSDrsbqMT7sL6CKPqgDCjebXwTSdT6bgmezudYBbmxdLZcz6bQKLRAH421Wa5YJAB5LBz1EDQQXNEr9i13BUY6nPDzQ/Hm4QXHApYxzOJBTWdTYtiWCbv1j4vpCCBsJiYCbBolL5DSSB0iAvBoLCCBUPucBXmuMCQvGeL3A+qz3IK7I/sS+DvuijB9GwSHVkeKGkJSxqmkkSBKAArBkGi2ogACc+SGMY5zkauEhSD0ZSIG6lQeq47hIOxvoNP65zNEEbQhucHRYC4MpkIMsCMHIgjCOIinPoojEABwsVkSDMdQBQ8SA2lyIJ1iuu61SSYgyTJDJmByQELRUu05zhBw3C8PwemxIZZq6Co1qsdkejWdxoSmKFFgMsJMVVJ6bmefU3n+ApQYBSAXQ9H0WmAlgHQOgAat0nAwOFBmkJmKXmHVjANU1cSZhMEm7N1ZCZjAJHsk8g0taSvDsJYcDzkuMTNTMi1xBsWw7HsUCVUcJxnCA0KwaQYB3kIIQ3FsMAfH0vxbdsvxEPVdyyCW9xgEq+FaDiAAGWDTbN85fWB1kQSg9JCUyVAsmyHLcnyApCiKYoSlKEAyrIcowAqnBzowcCciIAHzrqaD6gAxLdWBGia0hRYgJkxWoFnKFxhTnBTjkZS52W1KkuV+gVgb+cp1oRDZ0T6XEUhGUgJmcbFTP2mLRRKy6DFcxJPM6F5jTyYLwTC0FbVhStkX0RxCWM2xCUOiYIXmBztiZeJXpIMkjHaz5hVC6EqnqSwmmsPZsgTVLtOpOH5lsVZNtsyNDmq8zYmubU5rSdT7DQP4ht2/wrAALysHYADcGxBQ6+esKkdjFxsGxOpM0yVhRx4dB0wCB3HsisJ4gx52WrDABsrDBWYucFxT1Vi61OdoJmdjgukHc6bI/Ql2APdF1IaNIKAIR8HNqJ4HyICeJ4QA=="}
import { useRaf } from '@studiometa/js-toolkit';
import { damp } from '@studiometa/js-toolkit/utils';
// ---cut---
let current = 0;
let target = 100;

useRaf().subscribe(({ delta }) => {
  current = damp(target, current, 0.1, delta);
});
```

`factor` is **the fraction of the gap that closes per reference frame**, so it is stable for every value a caller can pass. `precision` defaults to `0.01`: below it, the value snaps to the target.

::: warning v3's `damp()` had no `elapsed`

```js
damp(current, target, 0.1); // [!code --]
damp(target, current, 0.1, delta); // [!code ++]
```

A factor without a time is a factor that means something different on every display.
:::

### clampDampFactor

```ts
clampDampFactor(factor: number): number
```

Keeps a factor in the usable range.

### decayOver

```ts
decayOver(retained: number, elapsed: number): number
```

The decay of an elapsed time.

## Springs

### spring

```ts
spring(
  targetValue: number,
  currentValue: number,
  currentVelocity: number,
  elapsed: number,
  options?: { stiffness?: number; damping?: number; mass?: number; precision?: number },
): [value: number, velocity: number]
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"69d35dcf4195001be6d84c21af3053a5b5b6ff1c0d04f8cb9c6778c273a6b4fd","data":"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"}
import { useRaf } from '@studiometa/js-toolkit';
import { spring } from '@studiometa/js-toolkit/utils';
// ---cut---
let value = 0;
let velocity = 0;

useRaf().subscribe(({ delta }) => {
  [value, velocity] = spring(100, value, velocity, delta, { stiffness: 0.1, damping: 0.8 });
});
```

It returns the pair, because a spring's state **is** the value and its velocity — hiding the velocity would make the next step wrong.

**It integrates on a fixed step of a quarter frame**, however long the real frame is, so `stiffness`, `damping` and `mass` keep their meaning and the duration is real. `stiffness / mass` is clamped to `MAX_SPRING_RATIO`, from which that step is derived.

`precision` defaults to `1e-4`.

## Smoothing

### smoothTo

```ts
smoothTo(start?: number, options?: SmoothToOptions): SmoothTo
smoothTo<K extends string>(start: Record<K, number>, options?: SmoothToOptions): SmoothToRecord<K>
```

**A `toggle()` over `useRaf()`**: one subscription however many times the target is set, started when the value has somewhere to go, released when it arrives.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"7597d7fc13630b2a6ba0fb1d9ca50a423642a666025f9e92bce725222b0d280e","data":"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"}
import { smoothTo } from '@studiometa/js-toolkit/utils';

const x = smoothTo(0, { damping: 0.85 });

x(400); // set a target, read the smoothed value
x(); // read it
x.raw(); // the target, unsmoothed
x.add(50); // move the target
x.jump(0); // set value and target at once — no travel, no frame
x.isMoving; // still travelling?

const unsubscribe = x.subscribe((value) => {
  document.body.style.setProperty('--x', `${value}px`);
});

x.destroy(); // release the frame subscription and every subscriber
```

#### Several channels on one subscription

```js twoslash
// @twoslash-cache: {"v":1,"hash":"d45e1634d1cc0f8bd6fcbe7814fa411af1a71634aa674bae43ee0de644b0f1fb","data":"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"}
import { smoothTo } from '@studiometa/js-toolkit/utils';

const view = smoothTo({ x: 0, y: 0, scale: 1 });

view({ x: 100, y: 50 }); // only these two are re-aimed; `scale` keeps travelling
view.jump({ scale: 1 }); // reset one channel with no travel
view.isMoving; // true while *any* channel moves
```

**The keys are the consumer's own** — a scale, an opacity or a progress as readily as a coordinate. One frame subscription, one settled state (the loop stops when the **last** channel arrives), and one subscriber call per frame carrying the whole record.

::: tip The record handed out is the same object every frame
As a service hands the same props. Treat it as read-only, and copy it with `{ ...values }` to keep one.
:::

The mode — `spring`, `stiffness`, `mass` — belongs to the **instance**, not the channel.

#### `damping` accepts a function

```js
smoothTo({ x: 0, y: 0 }, { damping: (key) => (key === 'x' ? 0.9 : 0.7) });
```

It is read on **every frame and for every channel**, which matters for three reasons:

1. **A component's factor is an option**, and `$options` is a live view over attributes — so a factor captured once would freeze an attribute the framework keeps live.
2. It expresses a factor that depends on the **direction of travel**: read the current value and decide.
3. It gives one channel of a record a different rate from its neighbour.

A number stays a number.

#### `precision`

Defaults to the default of the function each mode wraps — `0.01` damping, `1e-4` springing — so converting a raw `damp()` call to the helper does not move where it snaps.

## Inertia

The family a coast is built from, and what [`useDrag()`](/api/services/useDrag.html) uses.

**`inertiaStep()` integrates the decay across the step**, so any sequence of frames sums to `velocity · τ` exactly — a coast lands in the same place whatever the frame rate did on the way. `inertiaFinalValue()` is what lets a carousel know which slide a fling is heading for **before** the coast starts.

### inertiaDecay

```ts
inertiaDecay(dampFactor: number, elapsed: number): number
```

`decayOver` with the tighter clamp a coast needs.

### inertiaTimeConstant

```ts
inertiaTimeConstant(dampFactor: number): number
```

`τ = INERTIA_FRAME / ln(1 / damp)`.

### inertiaStep

```ts
inertiaStep(velocity: number, dampFactor: number, elapsed: number): number
```

The distance travelled across the step.

### inertiaFinalValue

```ts
inertiaFinalValue(value: number, velocity: number, dampFactor: number): number
```

Where it will come to rest: `value + velocity · τ`.

## Constants

### INERTIA_FRAME

```ts
const INERTIA_FRAME: number;
```

`16.67` — the reference frame, in milliseconds.

### DEFAULT_DAMP_FACTOR

```ts
const DEFAULT_DAMP_FACTOR = 0.85;
```

### MAX_SPRING_RATIO

```ts
const MAX_SPRING_RATIO: number;
```

The clamp on `stiffness / mass`.
