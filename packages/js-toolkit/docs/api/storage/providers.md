# Storage providers

A provider moves **strings only**.

```ts
interface StorageProvider {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  has(key: string): boolean;
  keys(): string[];
  clear(): void;
  syncEvents?: readonly string[];
}
```

[[toc]]

## The six adapters

| Adapter                                                                           | Backed by                                              | `syncEvents`             |
| --------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------ |
| `localStorageProvider`                                                            | `localStorage`                                         | `storage`                |
| `sessionStorageProvider`                                                          | `sessionStorage`                                       | `storage`                |
| `memoryStorageProvider` / `createMemoryStorageProvider()`                         | a `Map`                                                | —                        |
| `createFallbackProvider(...providers)`                                            | reads from the first that holds the key, writes to all | the union                |
| `urlSearchParamsProvider` / `createUrlSearchParamsProvider(options?)`             | `location.search`                                      | `popstate`               |
| `urlSearchParamsInHashProvider` / `createUrlSearchParamsInHashProvider(options?)` | `location.hash`, as params                             | `popstate`, `hashchange` |

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"5d349b257bc53d21cab4f32e3c866bd8980b2246486e0527f22783ebfaf6c99b","data":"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"}
import {
  createFallbackProvider,
  createMemoryStorageProvider,
  createStorage,
  localStorageProvider,
  memoryStorageProvider,
} from '@studiometa/js-toolkit';

// Try localStorage, fall back to memory when it is refused.
createStorage({
  provider: createFallbackProvider(localStorageProvider, memoryStorageProvider),
});

// A private Map, not the shared singleton.
createStorage({ provider: createMemoryStorageProvider() });
```

::: warning The memory singleton is shared
`memoryStorageProvider` is one `Map` for the whole page. Two stores over it see each other's keys unless they use different prefixes. For a store per component, use `createMemoryStorageProvider()`.
:::

## `createFallbackProvider()`

Reads from the **first provider that holds the key** and writes to **all** of them. That is what makes "use localStorage where it works, memory where it does not" one line rather than a branch at every call site.

## A factory exists only where its product has state

| Has state or arguments                          | Does not                   |
| ----------------------------------------------- | -------------------------- |
| `createMemoryStorageProvider()` — a `Map`       | `localStorageProvider`     |
| `createFallbackProvider(...)`                   | `sessionStorageProvider`   |
| `createUrlSearchParamsProvider(options?)`       | `memoryStorageProvider`    |
| `createUrlSearchParamsInHashProvider(options?)` | the two bare URL instances |

`createLocalStorageProvider()` and `createSessionStorageProvider()` are removed; the instances stay.

## A built-in provider never throws

`guard()` turns a full quota or a refused area into a `storage.access-failed` diagnostic and returns the method's fallback:

| Method                   | Fallback    |
| ------------------------ | ----------- |
| `get`                    | `null`      |
| `has`                    | `false`     |
| `keys`                   | `[]`        |
| `set`, `remove`, `clear` | `undefined` |

It reports **once per operation**, not once per area. **The area is resolved per call, inside the guard**, because the getter itself throws when storage is denied — `localStorage` in a blocked third-party frame throws on access, not on use.

`types.ts` states the same contract for a custom provider: report, return the fallback, do not throw.

## The URL adapters

They **rebuild the whole location on each write**, so a search write keeps the hash and a hash write keeps the query string. Their one option is `push`, which chooses `history.pushState` over the default `replaceState`.

## Writing your own

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a152b364f8720a68b6cdc0a6d5984dc326d25373f210953ec88a3cda82456271","data":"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"}
import { createStorage, type StorageProvider } from '@studiometa/js-toolkit';

const cookieProvider: StorageProvider = {
  get: (key) => new URLSearchParams(document.cookie.replaceAll('; ', '&')).get(key),
  set: (key, value) => {
    document.cookie = `${key}=${value};path=/`;
  },
  remove: (key) => {
    document.cookie = `${key}=;path=/;max-age=0`;
  },
  has: (key) => document.cookie.includes(`${key}=`),
  keys: () => [...new URLSearchParams(document.cookie.replaceAll('; ', '&')).keys()],
  clear: () => {},
};

const store = createStorage({ provider: cookieProvider });
```

Six synchronous string methods. Namespacing, serialization, signals and sync wiring are [`createStorage()`](./createStorage.html)'s — do none of it here.

## Tested at the seam

`providers.spec.ts` drives each adapter through the six methods for real, including a `setItem` that throws, an area getter that throws, `push` against `history.length`, and the `syncEvents` names of each adapter.
