# createService

```ts
createService<T, R = void>(definition: ServiceDefinition<T>): Service<T, R>
```

The primitive every built-in service is built on.

## The definition

```ts
interface ServiceDefinition<T> {
  props: () => T;
  hasProps?: () => boolean;
  start: (emit: (props: T) => void) => Unsubscribe;
}
```

| Field      | Does                                                                                |
| ---------- | ----------------------------------------------------------------------------------- |
| `props`    | reads the current props                                                             |
| `hasProps` | says whether there **is** a current value, which is what `{ immediate: true }` asks |
| `start`    | starts the source on the first subscriber, and returns its teardown                 |

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"f0cef24b2703e634509651d5a17c34d83953c36808dcc81ccd377e0e2b47bef1","data":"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="}
import { createService } from '@studiometa/js-toolkit';

interface OnlineProps {
  readonly isOnline: boolean;
}

const useOnline = createService<OnlineProps>({
  props: () => ({ isOnline: navigator.onLine }),
  start(emit) {
    const publish = () => emit({ isOnline: navigator.onLine });
    window.addEventListener('online', publish);
    window.addEventListener('offline', publish);
    return () => {
      window.removeEventListener('online', publish);
      window.removeEventListener('offline', publish);
    };
  },
});
```

## What you get for free

- **Lazy and reference-counted.** `start` runs on the first subscriber and its teardown on the last. With no subscriber there is no listener, no observer and no frame.
- **Symmetric subscriptions.** `subscribe(callback)` returns the unsubscribe function. A subscription is a **record**, not a key in a set, so two holders of one function are two subscribers.
- **A safe fan-out.** The fan-out walks a snapshot and each record carries an `isActive` flag, so a subscriber that unsubscribes during a delivery is not called.
- **Error isolation.** A subscriber that throws is skipped and reported as `callback.service-failed`.

Publishing is **re-entrant**, so any code that changes state after a publication must check first that the service is still alive.

## `hasProps`

Omit it and the service is assumed to have a current value. Declare it when it does not:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a56378d5233558780a431c6094f8a544cca64f17aface6f87dc1cc5e63fb960a","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjUjGY0AymSLt+MADwAhEf3wAFUhCxwKvIhHZQAfI2C8sajVrhpmpNFvxdV6uLwC+iXuNKTpAERgAzdjB2NHYIMHlFFTM4fW53T29ZBTQlR3NtXQMAHWCAWywIGwEhERhEqVwqKAh+BEQQOQBXdlYoXmZeOAlK3n81PN4Q51hA4NDwgDpKamYAc3rkZBAOMABrGfw0NA1EAHo9gCs4AFo0CAhWNZDJyyaoMLyYK0nYIj3mLHY97q9KuD2gmEYh60kmWzyrBAAF1oVRLNYGIgAAxUVgwMBzND4JAARgAzFQrKQ5s88ECyhVpDNVrgUVQlNZmPwaOQUS4KOhsHSCMQyDMaPQ8EFWf5mTBeCk0jEZgibHiACxojFYnGIXGo2YkskNKXRJw0oJ0zWM0jM1mKjlcnB4QgkchEuhIkCMUzqMiYPhUmB+MYhMIRPXpWKTN27XiMPgAXn0kqiwdlxKR+M16Mx2KQAFYidZSc6wwg0Ua8Qz7GaWfzEAAmK3Ubm2vkO6hOphhj0YPhBmKTIT8IpQODuUo1MCsDC8JrrSAAdzAyGhicRSAVADZlem1QB2HPa529/uFlbF9WlpkVtm4gActcwNoadv5jqFDXRaAETVIQjAaCHwhHY4nKcIFnedF3lRBM2zFYVQzRBty1PNyQ/L8GCLMA6VxU9ywtatNxvet70bAUWwaV0zHbL1QR9AIgn9cJIlSfUNH0cEHBiAB+dxGEjXgY14AAjC50WYMA+AAH0A0YjSgGYajqPAAHV8GeZTSF4AADAtI3UgRwisIJnBE3gIH434SHaIg2CaGBJl4X1mCaVg0Gcc4NLQUhrPU6Z4STJAVwATnXVUkEvHdEPvNiDTQukqyw81KxrTk6zvXl7WI59oLffhkIxH9eGHcIAMnNYZznBcfKXRBLygtNgrgsKdRAbLP1yw10KQWKmrLeKL2vJLbx5B8m0FZ0yPdGwO14AAlP9CowABBT9mAwGRitKljauxdwwCaPJ+MfEA5PqEAAHFnhc5TeE2/BjP8XhsQlawzQwWyABV8HYZxPo6Xgdr2shjPQ3gPrmVT7vsMBwYlEHlMsXgYHRJ5v14KT0PaIIOkhp7lu8kA5SRfzCWgjc/Ia51rramK4vPDqV3wlKhvS0a2wmyi/l8GjxgDBjpScFj8a4mA8hCLiC3cLsnGjWMdD0KXeAAVTAOAmlMwR2H22TamO0Qk2M0yekxLQhDQD9gkxKH7uEUgalnSZclydShZCHSxSVi2C2Mpo31cmB7XHZXVdIdWyFspSRB+gO4DV/a1ON024Fyb79rQacYAxIY3xE9HnK6KjeEAFAINKabopuYfxtN01h0RZZwv1gNT/EnFkAwT797DfadloLroIF+iBsSCOZdKeZx+OZNZgbIGywKRXEFRqmC1Sg4lwrx3zoqQInTR6jr6cGoin2ZpknlZPgnbysbwwljQ5ZlmSKvA3FMyJinECVBDGvPynN+pnCNRcOETVoA8gpCCdmyR4wxEMMAXIvATAxC4nLIw+UYB9mtoOd8LVkYuG4BQWBwNIrhh4nxZqKFJjXV4LGVEvADh9wHubVysAOD2gEs8VO6cx6MXgPggWEZz5ILlsADkuQcEAG4Zgn2YEgUAToMRwADHgZyIAXAuCAA=="}
import { createService } from '@studiometa/js-toolkit';

interface BatchProps {
  readonly records: readonly unknown[];
}
let current: readonly unknown[] = [];
// ---cut---
createService<BatchProps>({
  props: () => ({ records: current }),
  hasProps: () => current.length > 0, // nothing to deliver between batches
  start: (emit) => () => {},
});
```

This is what makes `{ immediate: true }` honest: the frame tick has no current value between two frames, the pointer has none before it is seen, a drag has none outside a gesture, and a mutation service has none between batches.

## What a callback may return

`R` is a type parameter, so a service can require its callbacks to return something. `useRaf()` uses it to enforce `RafRender`:

```ts
type RafService = Service<RafProps, void | RafRender>;
```

## Scoping it to a target

Wrap it in [`perTarget()`](./perTarget.html) to get one instance per target and per options, keyed in a `WeakMap` — the caching every built-in service has.

## Making a mixin over it

See [`createServiceMixin()`](./createServiceMixin.html).

::: tip A consumer's service is owned by the consumer
The shared runtime coordinates the **built-in** service caches across duplicate copies of the package. A `createService()` or `perTarget()` call of a consumer stays owned by that consumer.
:::
