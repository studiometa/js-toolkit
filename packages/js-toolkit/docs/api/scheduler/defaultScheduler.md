# defaultScheduler

The one scheduler instance. Duplicate copies of the package reuse the canonical one through the shared runtime.

```ts
class Scheduler {
  get phase(): SchedulerPhase;
  tick(callback: TickCallback): () => void;
  read<T>(fn: () => T): ScheduledTask<T>;
  write<T>(fn: () => T): ScheduledTask<T>;
  whenIdle(): Promise<void>;
}
```

[[toc]]

## `read()` and `write()`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"94dbdb16996fcb54a32605e14814f2f904e9bcd7de50f5baf6195b70383f3166","data":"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"}
import { defaultScheduler } from '@studiometa/js-toolkit';

const el = document.body;
// ---cut---
async function resize() {
  const box = await defaultScheduler.read(() => el.getBoundingClientRect()).promise;
  await defaultScheduler.write(() => {
    el.style.height = `${box?.height}px`;
  }).promise;
}
```

Both return a handle:

```ts
interface ScheduledTask<T = unknown> {
  promise: Promise<T | undefined>;
  cancel(): void;
}
```

- The promise resolves with the **return value of the task**, so a read hands its measurement back.
- `cancel()` is idempotent, and a cancelled task's promise never resolves with a value.
- **Queued execution only.** There is no synchronous escape.

### The thrash rule

| Scheduled from | Runs in        |
| -------------- | -------------- |
| a `read`       | the same frame |
| a `write`      | the next frame |

Each queue array is **swapped for an empty one when its phase starts**, so a task scheduled into the running phase lands in the next frame's batch. The `write` batch is taken after the reads run.

## `tick()`

```js twoslash
// @twoslash-cache: {"v":1,"hash":"019bbbdc1a1ca261edd9f93375256e7d2b38e52c82f5e4434af06b244fbe21af","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhpesAGbMArqzQBlfvhhQZZRLwVKVrMgB0w7ALZYIpUROmzNy1eSpQI/BIhAAVJbyExe40s0MwALRs7ADmYMq8cIo2OqTqaB78rI4A1p7ivInevv4wAO6mqQB0lNTMoc7IyCAcYKll+GhoWHCIAPTtAFZwgWgQEKyp7GjFIlJQ7BABaMzFsETtzFjs7dFatu0WMvIx2mTFTYasIAC6p1QizGZIAJxUOmChiUgAjABsVLOkoTAMLtsrHtbGU6rhEAAGKiKa7Mfg0ciIW4AXwo6Gw4IIxDIZRo9DwgmEoikwikACNoqR2GSYOpGHwALwAPl4RAg7CgZSuN0Q70+tRgTxeiFery+11+/xAJLg5Mp1NwD3YESQACZofhYfCcbzUeicHhCCQ7NQ6FKWBwuHxCSIxDBJDtrPt4hpgXF9EYTGY7Q6gRs4mUHE48O5vF4fH4AsEOOFIutYmoskkUvx0hBMtkI3lCqQSriKlUanUGlQmi02p0en0BkMRmM0BMpjM5gslis1m6yFt7ZZdv6DkcTudLt9/gAOKECoX4N7876SvCAvsJk1gtUarUItUQvXUDGG7EmvHmmaEKB8J22Ypodipxj8NisMlw1LqVy31IAYUfz9T3DpjIsmyHKBo4zggHIcr8FSNK8DS4imN4makDAzBQLwWCanAMDFLw76plEUEwWQcBiBAvCQKIqQwDAWC8AABvkShgAAklAOj0vRGGCpMTylOKlRINUIAoQ2pDCGUACqpIUtBCqlMOIDcv8twAOwPIKzwzogAAs4o/H8eA3qmoLKuC6ogDCfjaoiADMqm7pgBouEaOJfGaTBYLCMxkHwN4BOoYBSIYNImspbwQgArBp05IHp5QGVK/mKrUZnrpZmrWVuumRY5+4uYeuIeS4jBeZGfy+XasjMIFwWhVyo5vKKMVaUg0UJQuAIwNVpkqogFlWXC2WRa8eXOVixpFfiLhENcAhCHAgy0rwn4LUtDXXP8ryqupU6tYgu3zoZLg2utSp9bZG5ZTqqpjZirlHsVICMKe0B8KtwhLcUKShIwxT/VAzCzOozBgBgyCnP+rLspy9hgSGHgAFSI/Rp06N9EC/dw9HI1EszGbwr3oRAUgtKTpHMIT8BwBUSHkZmaM4fo+jIAAsgAIgAcrwABK9pkIK/AwKcjBlq0HTdiQKQ4KQxSGBAABe7CsKwcymKEWxge0ADqMBku0ACCAAKLHtIz7Q/QA+lcxncBtPKvLZ7WPPtl0dcdtSY714Ju4NNkRXdB6Te503PWVeQIn5RjLUFIVuUpjUirZ9x7cK8VHUl0fe0gvuZUNOqvDpgcFcHpqh6V3kVaQfCwNVtVx2FieF87mnCu1GeLt1szZ4guebjdO4XJZ0CYp6piiMAPq9pecS8MiEbTLwADkAAC4yTNMfzMN0vT9IMwxoEvADczNgDaxIyfKsEMlPjqdrLxmpIwjCT8lFBVbMc+AbwwD6Lw82fXRj9Rgb8P7MG4CfMAyIIFlGbEgUAZpBRwCmGAPAPQQDImREAA="}
import { defaultScheduler } from '@studiometa/js-toolkit';

const unsubscribe = defaultScheduler.tick(({ time, delta }) => {
  console.log(time, delta);
});
```

```ts
interface TickProps {
  readonly time: DOMHighResTimeStamp;
  readonly delta: number;
}
```

- Tick callbacks run at the **start** of the flush, before `read`, so what they schedule belongs to the same frame.
- **The subscription is the only handle, and it keeps the loop alive.** The scheduler requests the next frame when a queue inside the frame is not empty, or when a tick subscriber stays. **There is no permanent rAF loop.**
- Tick subscribers are **not queued work**, so `whenIdle()` ignores them.
- A tick callback that throws is reported as `callback.scheduler-tick-failed` and skipped, never unsubscribed.
- **`delta` is clamped to `[1, 40]` ms**, and the first tick after the loop wakes reports `1000/60`. `time` stays the raw rAF timestamp.

For a subscription that comes and goes within a cycle, use [`toggle()`](/api/services/toggle.html) rather than subscribing and unsubscribing by hand.

## `whenIdle()`

```js
await defaultScheduler.whenIdle();
```

Resolves at the end of a flush **and** at the end of a background drain, because it counts background tasks too.

It is one half of the timing recipe the [`/test`](/api/test/) helpers encode — the other half is the mutation observer's delivery latency, which is why `whenIdle()` alone is not enough to know a component has mounted.

## `phase`

```ts
type SchedulerPhase = 'idle' | 'tick' | 'read' | 'write' | 'background';
```

Reading it is a diagnostic, not a control. Code that branches on the phase is usually code that should schedule instead.

## The background lane

It posts its own turns through `scheduler.postTask({ priority: 'background' })`, and falls back to a `MessageChannel` message. Each turn runs a **5 ms slice** measured from the start of the drain, then gives the thread back and posts the next turn.

**Background work alone never requests an animation frame.**

A failure to post is reported as `scheduler.background-post-failed`.

## Error isolation

One try/catch per task. A task that throws is reported as `callback.scheduled-task-failed`, **rejects its own promise with the same value**, and is dropped. The flush continues and the scheduler never deadlocks.
