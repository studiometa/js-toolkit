# createGroup

```ts
createGroup<T extends GroupMember = GroupMember>(): Group<T>
```

A membership set whose members list is a reactive value.

```ts
interface Group<T extends GroupMember = GroupMember> {
  readonly members: Signal<readonly T[]>;
  join(member: T): () => void;
}
```

A `GroupMember` is anything with a `readonly $el: Element` — which every `Base` instance is.

## Usage

The coordinator owns the membership and gives out the ways in:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"9e1348ef98025ed8b9dd26042e2630c3f34d874d7935e24a8f6291e6bea2046b","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjAGwEM44ACAEQEs4WEOAFdSMAOKkIwrJRBw0rUg0QA2KsxhgA5mnxIAjAFYqi0tpgqQfAcyGiJUmXOa8wuRAAYqjfEtaMNORqAL4U6NgeBMRkcjT0eAAUrK7sAJScLOxcAELsMAA8ACqcdDRgULn5AApSWFwAvJx5cDC1EPUAfAA6YLwAtlgQys35clAQjAiIIEX4MJlsHKUkpBiZEIMQ7mBopfRalQB0caza08jIIK5gANZy+Gho9YgA9K8AVnAAtGgQEMxbrw0EcFMIoLxNpZWEdYERXqwsLxXiAALqoqgKJQqADM3muWl0+kQABZTEoLFYWrgNG4PPjfP5ArFEHiwhEcHhCKs4mUklg6mRMBkbIIRGJJNIsEdGNsAGa8bSITjAXqcdWcMCsfowZUKUhubQAbl6ITkWOUSBJ6gJOj0SBtZkpTHlipcdMMPj8pACQSQAE52dRIlyYuRTHyZokBR0hRgMlqdXq0AadOazCojAB2DSE+2k8nmSx4RM064exAGL1Mv2IABMniDmE5M25sQjCSjKV46UyYlYNElMgK1JHNTqcE6nUSaWVQ6wY9ai7aE6nvQGQxGjH7g6csioEymeAAwjuFqwwKVBphONo90der0AIKcHX9ABGZE4mlYJC4eicbR8E4PQFjlYQwECSFLwAAw+CA3BnGDODENBRHcKAjU1CA9ENTg4AAdxgGB6l6CEBG2dxmSgUpNB1XY4AoThP0YVhhFaTgiBJTgIP6aQGM4VgNi2HY9gI+ZL2BLgYDorQ0F6H8/xA+YeAAeQAWUEiplIWN9P1IAByLgIAIy8aCUCZTM4fhOHEgcUJgPilOBE5yXOJBLnLO4HieF53i+X5/kBFywQhKFFFhGB4URZFZV2MpXm3GAB0cKUjkefpmDRDF5AzAMbU0O1iQMKtqApYsZiSlL53ddwkBxasfWZYISqbENWzDXlOxAZJUjgDIsmWUcSjKQ4qladp6k4JpqUmyd1y2EZqXGSZplmFTBuk1Z1llES5P2cpjlOdyUCuG57ioR5njgN5Ph+P4ASBEFQshHUIrhBEkRRdFMTyytPAADlzIqrULZ0ZmW2k6tZRrfRZOscTaltoh5DsrGjQVlHjHh+DFBx5yOGLlVVS8NT0sgbs4ABlRUtWYAp+wmMBmHWUdZtXZBUU6E1SfVeC3GVaNiNIZVqQyBpOk4GdpslogEMwtUNVjMBBZwMhRfycXZflnmzV+7FDAbYGiXqsGKpAGLao8EwQEZJrazrJGojbcNqEjHq3sIKAMjZ8cOknI4ABIYyIXhYAKEmNVfRz9MpmntDphnkqZlnRiXdn/c6TnucVvmEJVqW1ZFtOYC1qWy7lsOeaj5XVeFjXWgrnXTWnW4YAwZVj22eI0AAaXbiPc+jj8KeVePE8Z7ZU99iaOa56uNX5guhfVkuy+liXOOb3nOFrwv67XmWt6rlumKIFJhF1FUh/J0g49plIk9YFPWfyZc5qz+eh6XuvV7Fo+N7axPjvPeK9i7/03pXBWYAQizmvjvW+98E6P0nszV+6c/ZdGzgvPOAt95/01gApuwCa44GXkXBupcj5QN1itI8Mx2ih1gIJTiF8FirHfAOAYIEIA6XwsId8KZiKcDlMMQSXA7A6HEXwmSjl9quD/A+MAcwFjuCUPAPYIcw5fgIm4OASjegqM4Fo2ApB8JSV3mZFSsj6JoCYpAPY2w+F8QgnsRgGAWAwCYnAXhwItKEQpr0AC0ggIrDIOsXi/E9gXhoi43YRxOAADkcL4DwmIH8rQuB+OSqQFmyohK7SGKJXo4khALFgFkH0aBoLWS4LovQUAfRWTbiRLgJi8KuN4MwayaBpKyV2LeCA8BXK5QNpWHEpVCom0QEDMqRYrDBykEwssNxraw2aoYRG4RgzIxdl1KwcUFA41sPYCUe4u7xXoJ3buZR+4YAKPOJ8SJOjpjGQYEk+Ipn5jrHWM2VhRR2HFKlGQFye5WyQDbO2cNgg/KdqGVGbtuoY1jFjDIiCx4P3pqg6eb8M5YK5q8y0lYsyfLzMSHMczwYgEQeCtQ6zawkjhR1BFYKowxhwKizg85lzv1XJ0I46LqaYqfi/EuvLM7ZzoWtIxiDrKXkPMIWxu9SCmKYmILAbBGAwBou+dYQl3AEUEqQH06wnFRXCZkPwOgFg+N6CId8AgDSx13g6sgJBLUXgsFwXV1lYC7GBHq7S7hVj4W9OeV8whFDvk0PhSwIyLQqAMP6SZZKkAUqdObGlUMPA2ihRs+sRgmUo3bIi9G7K4wZB/vg8BhDN6AOPlAQlKg6zWmNvmMklLzZL1pRSvNDKi17LRvyfwb0yAZAoWKvFk4m1IDrEYBqtppkdozVYIuPb6Uslats5sztOpDq7H1AaSxxqFBGgcCoJ65rTRLh/Bam49iQxAIeaVG1j1hLWMJIp+1RoXpGYoE6nlzo+WurdAKD1grPTQmFN6MIPoxW+jlBNs6jD+jbcSZd5UqRjGzWmjdLUswDr3aWpIntoAZG5TPFcmd+VL0SLfSh4quhwPrVAqVeAABS+cmIxNvJYPhikwIQSgk4zhjBbgGLAAAJUsOhPCoEQI5MspJOpfg9j9FYG3LgiDUlYH4aQUO7qLw8TuJAKycT5KQBVavISt9OBWsqMpGy+pWCKkeMxAItwRFSH6CwmC9rHW8E/KCsoSFeisWYMwUTtxvG+L2Evf8Kk1FiCOXeKUtkJLmrMXoeyqWZCCSwDgJQjEtJQAUslJSZwXOXk/KIsQLCktfm2AsRQmnd6rAk+pGOFMdO1JYa0PYgAUAk4EvOTuitUeutVwBxqSdDce0jAYE8wzECd6OBSC1SnFiCcvAZxXWzHbC1fGv6dYAakpBgWTtVhu04cQL2700L6oA0Iyy920YR2WDHcYg+lGP4zvrADG2Xz0N/LwGum7d2awshJFsjku6XtIvLZy0BE6IFAMbfrIlOI6wFVTRdldeBla0tmX2qHz2S2sp6lgd7QRx3fdxZg6dGPcQ4gXUD0Gl3QfCyJ3hwwBgyeuwp71Hs/VFjZDFWew6l6JzXqnT0Poi0H3YafatPARjNrvp2psL9Ayf1HTchcM6bgLoEF8jdfy90gpPVBFB160JIrRS+tlJn9UcSocXe2kHEMlerKQMT+7+aDAEe3e1YtAvXuke9scvGZy0rKzAZQuBrHnesnnWh9n+OZiE5u37yHwQJn8/2cOn0o7SC04IRg2emc/s4iMLMtnePMOc5LT7mZPPWSqAL/uj2lgvYilxoC/G95zPapnILYh6Plf0JAAAGV4HKGA7jPF2f+NF6OF49h/GYgsMMBooB+oSepVg6xULoRYZ4i8eW1vCbAL0RIYijNKBNbvOUOl+gZGy3sUgEFjJWNUWUTgMEgckSriSEnAQ2cAGAkEyqvQ7AkBjAiAj4O8sBUBw+UA0skcUcGwYARycAmK16rABELmG+qS+igcbgHwC+aAiQVMUIwW9AaQOCGoJ+pAl4uByCzAoIAiAWn4iQiQ58zAl8ZcwAnAgAZAScCwKMEhCIEviFJNY67noQhSI2a8C0BuAORoQsEqb2TZIKFcApDbDaC2SLY9JwC9AmRgBMRqEXjrDuAKCGgIE34IJRIj4ZAYFRzMGXjIAiAcoCrOFoFpBMT1rCFiEhCoiSF/YfK/Lu7kqe7Up+G0olRt6OzB67JEaC6I7Chcp7g8qy78qCrjwoLJxTzoKFCy6SoHgq4zAyp7ZZLyqTCKr7TDCqoOQaoBDarMR6qagwCGqP5H6WIa4TYWD4QQB2pcHbiBYUwuqtD6YLCMiTYdG+pyQBolZdEhpwBhosL9CRqsDRo2pxp/ZGAGBnbTLpqN4zBZpeQeAGALok4wow47Jw7k7h495kZCrsEirFGToM6fz8r+bjE8HhaRYeaCz8GXzKjYolGMaTiczj5MQdAbbYEAD8xMQ8AwOoEIKUyJzEQUyUYAuszG4+x0BuIAHhCAVAAAqtgWMU6jACcD9KMkSocXXrjm7hnvINSRMQkTcf7rWPnikY8WHgjtTp9oKhCV8ZXvigcXWG7vXqcfMngBcS3tcW3iSMkbDvCk8UihHn3ickCgTFoLVlqnRjUeCUUWgiXDCcqEngyZmK2tEbhhzjMAacMFqlyW3ihp3sRmysKaXsPLHKac/J8T9nPAcUYB2rKbEYqRWMqbbDySyKoEHuqcypqejNqVHgPjHjIEcHHijprFafLAcVmFEfXhhvKZnmQgkbmnGTCp6ekT6WXjWhXlRl0IWRSiWbEWDpcYYFWbnmmrWa9t2L2OrsNAdGNDetLjNN8XesMIrq0GxlUa+mLplprntPIZLn+mcMSUBpdKbqBhbo9CFDbuFLBlFJ9MiE7jaRCgDKzrjqWVSo+kqT2fbJuvcTuhqYKamS8ZHgCqcsCtKM6aQEaaKWaTiq0JaQ2gcf6IDrjnKVSgBa6TdgYDns+TWfye+YXt6cXh9r6cBYGeacGRKqiH9qoJ4DeedrBZmjUQkchQ9v9P2UioOSLsOW/BLmOVOjLlOfLveiXPOetLMW+suZ+nIXsLrvokSR5Ibt5DuSBuboFAeZBuCLbu9KefBheUhmoHWCmudneebA+dGTRfmidqET4NAFEOrj+XqXuKOReiXPAuqFiNUowFgQqIYU0MIaWMqAZBZYPlKAZOITzIrAAMRFyNB9jJS7hSjLjTgMGIHqgxTXq4SkEmIwCJDeWZlYB0F2J2VkwmmOb6LBXCz6KIJMTvC7Yjx3w8IOTPyWF1GMANEDJNFkDfz5y/yNlUKbyJVHAFUUxHC0ZFwBGcClWkn8blaCbrbQRDzI506NxHydU5nCwDWlXyZuDnwGjr74SKAYBcBLYwCKwSGxWvh+HoFDylXVHlXrG8C6Y2RCSglXxiDfC+AL6ebLVgCrU9gNWXjJS+CDG0lDweF5VdUhUCo1GcEOr/EpXGnnVlydXwUpWIJpAxWkxSGOHqjzXl5ULADI2Kyw2Q3+lVWirUgwkqjI16zUrQhICgA/q4HbB4C9IgAhAhBAA="}
import { Base, createContext, createGroup, type Signal } from '@studiometa/js-toolkit';

interface GroupApi {
  members: Signal<readonly Base[]>;
  join(peer: Base): () => void;
  open(peer: Base): void;
}
const DisclosureGroupContext = createContext<GroupApi>('disclosure-group');
// ---cut---
class DisclosureGroup extends Base {
  static config = { name: 'DisclosureGroup' };

  #peers = createGroup<Base>();

  api = this.$provide(DisclosureGroupContext, {
    members: this.#peers.members, // the members to read, in document order
    join: (peer: Base) => this.#peers.join(peer), // returns the leave function
    open: (peer: Base) => this.open(peer), // the invariant stays here
  });

  mounted() {
    // The membership is a value: re-check the invariant on each change.
    return this.#peers.members.subscribe((members) => this.enforce(members));
  }

  open(peer: Base) {}

  enforce(members: readonly Base[]) {}
}
```

A member joins the nearest group whenever that group appears — see [`subscribeContext()`](./subscribeContext.html).

## What it does, and what it does not

- **`join()` returns its own `leave`**, so a member that moves to a nearer group leaves the old one first.
- **The membership is a value.** A coordinator subscribes to it and re-checks its invariant on each change, rather than being called back on a mutation.
- **Document order is the tie-breaker**, so the markup decides which peer keeps its state.
- **Nothing sweeps disconnected members.** The teardown of the member removes it.
- **It names no group and resolves no scope.** Scope comes from nearest-provider-wins, so a nested group takes its own members only.

The helper holds a `Set` and a [`Signal`](./signal.html), and nothing else. That is the whole implementation.

## It replaces `withGroup`

`withGroup` is not ported. A group is a provided value now, so its scope is the provider's subtree rather than a name in a global table — and a nested group is a nested provider, with nothing to configure.
