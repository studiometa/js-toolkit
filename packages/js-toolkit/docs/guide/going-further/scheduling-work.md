# The scheduler

One frame-aligned scheduler is the clock of the framework. It replaces `domScheduler`, the `RafService` loop, `SmartQueue` and the view-transition scheduler of `@studiometa/ui`.

[[toc]]

## The lanes

```
frame start (rAF)
  1. tick        — fan out to the subscribers of the clock
  2. read        — measure: layout reads only
  3. write       — mutate: DOM writes only
style / layout / paint

between frames, on its own turns
  background     — time-sliced lane: mount and update lifecycle work,
                   mutation-record processing, manifest loading
```

- **Frame alignment.** One flush per frame, at rAF. Every read runs before every write, once, before paint.
- **No thrashing.** A `read` scheduled from a `write` runs in the **next** frame. A `write` scheduled from a `read` runs in the **same** frame.
- **Bounded phases.** Each queue array is swapped for an empty one when its phase starts, so a task scheduled into the running phase lands in the next frame's batch. The `write` batch is taken after the reads run.
- **Error isolation.** One try/catch per task. A task that throws is reported and dropped; the flush continues and the scheduler never deadlocks.
- **Queued execution only.** There is no synchronous escape.

## Reading and writing from a component

`this.$read(fn)` and `this.$write(fn)` tie tasks to the instance, and unmount cancels the pending ones:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f483577a86d5f7bac022e07837cae129e158302e9ffd481b0456a460a3e75a18","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class Reveal extends Base {
  static config = { name: 'Reveal' };

  async mounted() {
    const box = await this.$read(() => this.$el.getBoundingClientRect()).promise;
    await this.$write(() => {
      this.$el.style.setProperty('--height', `${box?.height}px`);
    }).promise;
  }
}
```

Scheduling returns a cancelable **handle** whose promise resolves with the return value of the task:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"1515a4edcd2d1573135ea6e65c112d82ef6160e1b741ebe8530eae79bea86e04","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AzAVzAGM0BLCMAAgFsYAQzjNSMABQBKRLwAKpCP05wYAHgAiAeQCyAJRgdeAH16tYjTmBhQAfJRBw0Q0g0QBGAKxUANjDAA5mj4SADsVM6kATBuIIIiYri+VriIAAxUbPguQhxkSF4AvhTo2KkExPkRdLFsPE68znAA1rIAylk2zH5QACoizZq6Bhz2VE4ubgDM3iB+gcFIACwRLtGxTc0OPikFmdmkuTTkiAAcxaU4eIQk5NX0eBJCOyJSvHVgDRZC3Wgd+F0/KR2p0oN0yAAdMCcfhYCCuXjfX7/QFVEBQCBsBCIEC9AG8HgwXiMQ6CAC0z04AWsUF4cFB4OBjXxbB8mOaBMYzKJJKEggA7vDmgA6BzOALY5DIOZWLZUfBoNBYOCIAD0qoAVnAyWgIBAfM1OGhhU5mFBuIJnMLYERVUIsJxVfSAWCgaqkT4/gygcKFfwfCAALqB8aRNxLABMvn8QRCHgAbKsojE8B6vS7Gdtdh59jk8iciiVqGVrpU7tQao9LYQoG8Ua6yMLxEIoEN9IY0LYJIwwLJpLwALy2XjadscGS8evgvoDNsjTsOCauJCeACc0YWcZW1DWKZxzagWesexAWTzxyQUwjF2LVxxNzRNAeOI+DRgPlkAAlejoADIAUT8QQwAYUNJjCDI5hjRZECjHdk1id8j1Sdxc0OfNlimG9MDvCpbjFSscQkatoDeQCYGA411gAIQgcwrACABhHZ/DQedpFkUd5wcDEsTwPEiQAKkEgADcjKOFGi6LAc1AmYzhWPYqQROEgQYhrXhxDQMRPl4IQR2GDsCQAIw1IysEUIhOFkgJeCsRh4X4IQuB4PTjLotBuTpTgAC8iQgLkhD4d8KNYvSZLstA4F4OE4CNbg+HEHxnM4EhGggLyrJgfk4VcYUoShZAdA0AA5XgDEYMh/DYGBAwkBUlRVdUbXfCAcFIYV+AgHzOB8ZLhXhAJ3UxOBVQAdRgYzVQAQTkABJVVxNY1UpPouSWJA+cpEXMMwimDdYyQCNUPg9Y8FWmSGPkxSO2Qk8z3Qi9ECWeNsJLe8ywI59T3qTz3NoTjDKMUxzBgSwaR28CPDScIoM3S8kzOnF/ru2C0KOfIzje3CH3LJ9al+xoBhBDMen6Fo5w7MZHF2jx3HXOHDuexG9x3FpUbgh6MZOCM0mx8pca+2IJAstqyEwOtvRscnBi4qnhVF5RVFkBQlBUdQ5eBswZLBlI7Eh5cPAjbd5iZ2HIiRkBFfVjn0Yw2DPH50t8PuAnPk8zYSdRGcKc1hcwMN9wZgOmDtwt1nNlR/bTwObmjqdj6XYrb7iPU0jJyln3ZaBzthTYIKap8DjeCICBrINtx3CWSDTZgxNTtZ/P2CQ5Jj0QaOuft0IE7wx9CJ+93eH+wGx08kGdfBmwK4KUJo9ruNo/D2IUdb1Jt07p7V0KEMftgPARAwdhiVYDgErUhJxH7YAoV4d5Cc2QdETBn5PSnH0Dwkfsh14d9JJiWi1pMQ2mxDs0gpAAG4b530Hv9R+Qh+RCCNETFoCtFBKxgJAvgyCRRN0LtIcBvB1R2VgLCCANAQJQK0jpIeEBaCYMKA4S0QgkCgBqP4OKPA8BRRAIUQoQA="}
import { defaultScheduler } from '@studiometa/js-toolkit';

const el = document.body;
// ---cut---
async function measure() {
  const task = defaultScheduler.read(() => el.getBoundingClientRect());
  const box = await task.promise;
  task.cancel(); // idempotent
  return box;
}
```

## The tick

`scheduler.tick(callback)` subscribes to the clock:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"019bbbdc1a1ca261edd9f93375256e7d2b38e52c82f5e4434af06b244fbe21af","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpesAGbMArqzQBlfvhhQZZRLwVKVrMgB0w7ALZYIpUROmzNy1eSpQI/BIhAAVJbyExe40s0MwALRs7ADmYMq8cIo2OqTqaB78rI4A1p7ivInevv4wAO6mqQB0lNTMoc7IyCAcYKll+GhoWHCIAPTtAFZwgWgQEKyp7GjFIlJQ7BABaMzFsETtzFjs7dFatu0WMvIx2mTFTYasIAC6p1QizGZIAJxUOmChiUgAjABsVLOkoTAMLtsrHtbGU6rhEAAGKiKa7Mfg0ciIW4AXwo6Gw4IIxDIZRo9DwgmEoikwikACNoqR2GSYOpGHwALwAPl4RAg7CgZSuN0Q70+tRgTxeiFery+11+/xAJLg5Mp1NwD3YESQACZofhYfCcbzUeicHhCCQ7NQ6FKWBwuHxCSIxDBJDtrPt4hpgXF9EYTGY7Q6gRs4mUHE48O5vF4fH4AsEOOFIutYmoskkUvx0hBMtkI3lCqQSriKlUanUGlQmi02p0en0BkMRmM0BMpjM5gslis1m6yFt7ZZdv6DkcTudLt9/gAOKECoX4N7876SvCAvsJk1gtUarUItUQvXUDGG7EmvHmmaEKB8J22Ypodipxj8NisMlw1LqVy31IAYUfz9T3DpjIsmyHKBo4zggHIcr8FSNK8DS4imN4makDAzBQLwWCanAMDFLw76plEUEwWQcBiBAvCQKIqQwDAWC8AABvkShgAAklAOj0vRGGCpMTylOKlRINUIAoQ2pDCGUACqpIUtBCqlMOIDcv8twAOwPIKzwzogAAs4o/H8eA3qmoLKuC6ogDCfjaoiADMqm7pgBouEaOJfGaTBYLCMxkHwN4BOoYBSIYNImspbwQgArBp05IHp5QGVK/mKrUZnrpZmrWVuumRY5+4uYeuIeS4jBeZGfy+XasjMIFwWhVyo5vKKMVaUg0UJQuAIwNVpkqogFlWXC2WRa8eXOVixpFfiLhENcAhCHAgy0rwn4LUtDXXP8ryqupU6tYgu3zoZLg2utSp9bZG5ZTqqpjZirlHsVICMKe0B8KtwhLcUKShIwxT/VAzCzOozBgBgyCnP+rLspy9hgSGHgAFSI/Rp06N9EC/dw9HI1EszGbwr3oRAUgtKTpHMIT8BwBUSHkZmaM4fo+jIAAsgAIgAcrwABK9pkIK/AwKcjBlq0HTdiQKQ4KQxSGBAABe7CsKwcymKEWxge0ADqMBku0ACCAAKLHtIz7Q/QA+lcxncBtPKvLZ7WPPtl0dcdtSY714Ju4NNkRXdB6Te503PWVeQIn5RjLUFIVuUpjUirZ9x7cK8VHUl0fe0gvuZUNOqvDpgcFcHpqh6V3kVaQfCwNVtVx2FieF87mnCu1GeLt1szZ4guebjdO4XJZ0CYp6piiMAPq9pecS8MiEbTLwADkAAC4yTNMfzMN0vT9IMwxoEvADczNgDaxIyfKsEMlPjqdrLxmpIwjCT8lFBVbMc+AbwwD6Lw82fXRj9Rgb8P7MG4CfMAyIIFlGbEgUAZpBRwCmGAPAPQQDImREAA="}
import { defaultScheduler } from '@studiometa/js-toolkit';

const unsubscribe = defaultScheduler.tick(({ time, delta }) => {
  console.log(time, delta);
});
```

- Tick callbacks run at the **start** of the flush, before `read`, so what they schedule belongs to the same frame. A callback measures in `read` and the render function it returns mutates in `write`.
- **The subscription is the only handle, and it keeps the loop alive.** The scheduler requests the next frame when a queue inside the frame is not empty, or when a tick subscriber stays. There is no permanent rAF loop.
- Tick subscribers are not queued work, so `whenIdle()` ignores them.
- A tick callback that throws is reported and skipped, never unsubscribed.
- **`delta` is clamped** to `[1, 40]` ms, and the first tick after the loop wakes reports `1000/60`. `time` stays the raw rAF timestamp.

A component that needs the loop for part of a cycle uses [`toggle()`](/api/services/toggle.html) rather than subscribing and unsubscribing by hand.

## The background lane

It posts its own turns through `scheduler.postTask({ priority: 'background' })`, and falls back to a `MessageChannel` message. Each turn runs a **5 ms slice** measured from the start of the drain, then gives the thread back and posts the next turn.

Background work alone never requests an animation frame. `whenIdle()` counts background tasks and resolves at the end of a background drain as well as at the end of a flush.

## `nextFrame()`

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e3558bb145bc8dee52cca866465c0efe0477c4ba09b842f2ce7ff1d50fcda61a","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvMHTQAxUswC2MRt0S8ACqQhL2cGAB4iEdlAB8AHTDslWCKTTTZC5bipQIIhIhABBAHdmdic0fBhnel5mGyVmcUkBRRUAOkpqZgBzH2RkEA4wAGt0/DQ0LDhEAHoqgCs4AFo0CAhWQpCUuDRBKAkVNGYU2CIq5ix2KrgRcKhBVjIqmXpXVNKlVhAAXU2qLuZHJABOKnmwTLCjqgHSTJgGXyX5ZPd89hkkAAYqaf3mMTIjgBfCjobC4XyEEjkK6yPBCUQJKTMfg0UiaYJgNBqDTaXT6IwmMzmdJ7A6IABsAA4TjAzhdEABGL4ZG53PDI1Hot4ME5vcEAJm++F+/3IjIArMDQTg8JCATD6Ew2JweJEnm5sVodHoDMZTBZrLZ7I41SsXp5vHhAsFQuE1dFYvEJFJ+M80lcsjk8gVilRSuVKjV6k0Wm0Ol0en07oNhqNxpNpjBZvNSIsXG61httrtrvdDgyaXT8JcWbd7uB0250gVwQBmIUi1FISmAnYgETQcEgI0OJzAU3PXiApK6XgAcgAAhHerpo3VGs1Wu00GOANzWaxcDCiATCMTO6IoshczFqXjAay8aJBEIDjXcddgQHpfrMJCgWS0uDOvD1ECAwEgA=="}
import { nextFrame } from '@studiometa/js-toolkit';

async function afterPaint() {
  await nextFrame();
}
```

## `afterWrite` is gone

rAF callbacks run before style, layout and paint, so **no phase inside the frame can read post-layout geometry**. Measure in the `read` phase of the next frame, or use a `ResizeObserver`.

## View transitions

`viewTransition(update)` is a standalone export with a progressive-enhancement contract: where the platform has no `startViewTransition`, the update simply runs.

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"755f3d9109290b86961f34715788b344abc6d1d5c61b595ee3eac382b94548c4","data":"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="}
import { viewTransition } from '@studiometa/js-toolkit';

async function swapPanel(el: Element, html: string) {
  await viewTransition(() => {
    el.innerHTML = html;
  });
}
```

- Updates queued in the **same flush** batch into one `startViewTransition()` call, so a backdrop and a panel animate as one transition. Each later batch is appended to one promise tail, so several flushes during one transition stay serialized.
- The scheduler flushes the pending `write` tasks before the snapshot. Writes scheduled inside the update callback run within the transition.
- The helper is standalone. `Base` has no view-transition method and no import of one.

It composes with a negotiated `domUpdate()`, where the ancestor chooses the lane because it knows whether the region animates:

| claim                                         | effect                                                               |
| --------------------------------------------- | -------------------------------------------------------------------- |
| `wrap(viewTransition)`                        | the change plays as one batched native view transition               |
| `wrap((apply) => this.$write(apply).promise)` | the change lands in the `write` phase, batched, cancelled on unmount |
| `wrap(motionView)`                            | any object with `update(mutate)`                                     |

Neither runner is the default.
