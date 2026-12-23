# useDrag

```ts
useDrag(target: HTMLElement | SVGElement, options?: DragOptions): Service<DragProps>
```

A drag gesture, with an optional inertia phase.

## Props

```ts
interface DragProps {
  readonly mode: DragMode;
  readonly x: number;
  readonly y: number;
  readonly deltaX: number;
  readonly deltaY: number;
  readonly originX: number;
  readonly originY: number;
  readonly distanceX: number;
  readonly distanceY: number;
  readonly finalX: number;
  readonly finalY: number;
}
```

`isGrabbing`, `hasInertia` and `target` are removed, and `props.MODES` with them.

## The modes

```js twoslash
// @twoslash-cache: {"v":1,"hash":"530c18c5343950bfaf49f9af5a199e9be81729721cb4e0407c1f0b3b9a3efabe","data":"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="}
import { DRAG_MODES } from '@studiometa/js-toolkit';

DRAG_MODES.IDLE; // 'idle'
DRAG_MODES.START; // 'start'
DRAG_MODES.DRAG; // 'drag'
DRAG_MODES.DROP; // 'drop'
DRAG_MODES.INERTIA; // 'inertia'
DRAG_MODES.STOP; // 'stop'
```

`idle` is new in v4. `DragMode` is derived from the frozen object — that is the pattern for every closed set of strings in the framework.

## Options

```ts
interface DragOptions {
  axis?: 'x' | 'y' | 'both';
  dampFactor?: number;
  dragThreshold?: number;
  inertia?: boolean;
}
```

The v3 spelling `dragTreshold` is fixed.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f0440041444cbb3b0499235959176c72c8c9170ab54e36c0da271a7fb36882a8","data":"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="}
import { Base, DRAG_MODES, useDrag } from '@studiometa/js-toolkit';

class Slide extends Base {
  static config = { name: 'Slide' };

  mounted() {
    return useDrag(this.$el, { axis: 'x' }).subscribe(({ mode, x, finalX }) => {
      if (mode === DRAG_MODES.DROP) {
        this.settle(finalX);
        return;
      }
      this.$el.style.transform = `translateX(${x}px)`;
    });
  }

  settle(x) {}
}
```

## A gesture the browser can steal is not a gesture

`useDrag` owns both axes by default and writes `touch-action: none`.

| `axis`   | writes  | and                           |
| -------- | ------- | ----------------------------- |
| `'both'` | `none`  | —                             |
| `'x'`    | `pan-y` | every Y movement prop is zero |
| `'y'`    | `pan-x` | every X movement prop is zero |

It writes **only when the computed value is `auto`**, and it restores the previous inline value when the last service of those options leaves. Services on one target share that ownership.

The click that ends a drag is suppressed from a flag that movement on the owned axis arms and the next `pointerdown` disarms — and only for a **trusted** click with a non-zero `detail`.

## Inertia

With `{ inertia: false }` a drag publishes the **exact projected destination** at `drop`, then goes through `stop` to `idle` with no tick subscription at all.

With inertia, the coast subscribes to `scheduler.tick()`. Decay is expressed in time, not in frames:

- `INERTIA_FRAME` (16.67 ms) is the reference of every factor;
- `inertiaStep()` integrates the decay across the step, so any sequence of frames sums to `velocity · τ` exactly;
- the settle position is `value + velocity · τ` with `τ = INERTIA_FRAME / ln(1 / damp)`.

The velocity is sampled as a distance over the interval between events, smoothed, with the interval clamped at both ends. **At the drop, the velocity is decayed by the idle time through the same law** — so a pointer that stopped moving before release does not fling.

## Keying

`useDrag()` keys its axis, inertia, damping and threshold, so two callers asking for the same gesture on the same element share one service. See [`perTarget()`](./perTarget.html).

## `{ immediate: true }`

Does nothing outside a gesture: there is no current value between gestures.

## Mixin

```js
class Slide extends withDrag(Base, { axis: 'x', inertia: false }) {
  dragged({ mode, x }) {}
}
```
