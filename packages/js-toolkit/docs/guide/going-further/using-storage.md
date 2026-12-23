# Storage

`createStorage()` is a typed, observable key-value store over a `StorageProvider`. **One seam, six adapters.**

[[toc]]

## The store

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"56547d7f2329a0258749639f556bc2896d05107f6509f2c16253a524b3f05516","data":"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"}
import { createLocalStorage } from '@studiometa/js-toolkit';

interface Prefs {
  theme: 'light' | 'dark';
  seen: string[];
}

const prefs = createLocalStorage<Prefs>({ prefix: 'app:' });

prefs.set('theme', 'dark');
prefs.get('theme'); // 'light' | 'dark' | undefined
prefs.get('theme', 'light'); // 'light' | 'dark'
prefs.has('seen');
prefs.keys();
prefs.delete('seen');
prefs.clear();
```

`createStorage()` owns everything a consumer thinks of as storage: key namespacing through `prefix`, serialization in both directions, a `Signal` per key created on the first subscription, and the reference-counted wiring that keeps keys in sync. **A provider moves strings only.**

## Observing a key

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"2f657ba3fff9191e0801a79f68f9daa85b279f60462fbc204bf45ff3005e3c0f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAgFdXOAjORqQCWvGInYAKAJTsAvAD52RCEKiUQbAIakGiAGxUANjDABzNPiQBGK1TTbTMXSG5w+A4aPWGhYXIgAGKkZ8bU1GGnJ9AF8KdGx/AmIydRp6JhY2dixSGAAzOHEAZTQIUk1HAElWezBGGAAeAAVcgvl1LR0kACYgkGMzCyQAVjsHJzwc/IQjX38+kLCIlMRe2PicPEIScjs6ZwkAWydCKBkSsoqYaq06xpbp+QA6N35BEUaAHWp8GGPv+QSADWMAw4m+Fj+MG+FHYjE0hkMvHCQPEEiICM4YnY3x8pnwaG+7AAPjiQFBtECiaTuLA8nMznJFMpVLCIFg0EJMgB+YqlcqOIrud6iADyHK5rCkaJkCiUKjUVCgEEYCEQIFF/DIJHYLBg7BBGCe7AAapj4OwLJoOHAyEIEUIAF76yHsOCaY7sbT62A+HYwKC6u5PVIVNXIZAgXJoTikVjqACqPDenhgIYAuumqJ1dN0DP0TOZLIgAJxjUiOZyvDwfbxzJALULlZZRPPragJLbJXbUfZ4CRYMLHSIyDGGLHg/pCfGEkAkskU0hUuc0sB0hkdexdRDDWwFwbF0bUcbOMdYut+HrBJvhSJIADM7cwm3V2xSe3S6oxpHYysYnGOMA0HEAARFUAJMBglRVNUQAAKjggADAB3XxlWQp4/wgoDEIQ9ho1jVgvXw/IyBMepLQgS1fl/cDAI4ZggM0Bl2F8aj9VQtcIAwz4wF45AAFkQIAOXYAAlUjcjudMJAJNAsEKAB6RTYBIQx2TIJ5DggR0hERTQnjKUwVJgxSAHUYF4RSAEEmkqcy0O4kz/3oqRN20XQ9AAdiMQshkQAAOctKzwLD6Ivfx72vJY70QAAWJ9O1fbtUj7dUB1IDSdAwGQwJcyDMLoyCAFFjHo8QAAkABUBIAGVKqEgPUP9YKqmiEMQsKSrKyDcLgkjNCgABaFhDAwbJMpwbLdTydj2Dy7COF8SI8nCfUCLjOA5oa+jqOtVittdTKIA4GAeqAma5q6i6JDyMp2DoD0sGMWFXQaAlDkMRQzsajg7p/aq6to/KgLgKQnl4/ihNEiS8jI6TZLQeSlJUmA1KyrSdL0wwDKM5y4HMyybLsxSFvo5zFp2yC3OzLddC8/MBiLawjy3EL1WutAqaa2ZL0QKKQEWZtYqsR84g7F8kh2VLPxADKsswGRAdq0VSCKE0AHFubQTDrU0W1gPm0UBJKYQzAEzQsGamC8EEkTxMk8iYBkuSFMQZTVLOjHtN0/TDIrfHCas2z7OV7WVL1g2aY0OmkBLbpfIPJAfOPCsJg5yOJl5yLouFlZuhLRLJbfHs0gONC6Fy43Td8UwLawZA2DN0x03EJva/nWl8g3WmPOsAI+iZ/zWZPPBIWOCKH1z28VnvLyi8SEuZYOQdymHMhR3NSc8QJakF0pPeu/pPxFRjvvECsAIgv3Zmd2C9OQDPXBs6nwWbxbJA4uGBeu2lj8V8mmQRW7ALgChgEKFMHxxSckyE8IQhxjhQHtDQXk7BeAQAgMYTQYBO5rm7ifdy25RZHiHsWMsqd2YgHgYg5Bz8px8yPELGeUQEpZkFtARIjEsiuGFKmOQE1pgvF4R8CQvF2DsAAOTjxgBIigYjJBP1lIoYA8jxGc0KiDLm50dYUnsAbJ40j+FP3YNybkkid5oAkQAbnkbEeRwBWIIIDLQ8QaBSBYnYHYsAUgrHqGHJoJAoB9gmDgJKMeCBojRCAA="}
import { createLocalStorage } from '@studiometa/js-toolkit';

interface Prefs {
  theme: 'light' | 'dark';
}
const prefs = createLocalStorage<Prefs>();
// ---cut---
const unsubscribe = prefs.subscribe(
  'theme',
  (value) => {
    document.documentElement.dataset.theme = value ?? 'light';
  },
  { immediate: true },
);
```

`destroy()` releases every subscription and the shared listeners at once.

In a component, hand the unsubscribe back from `mounted()`:

```js
mounted() {
  return prefs.subscribe('theme', (value) => this.apply(value));
}
```

## The six adapters

| Adapter                                                   | Backed by                                              |
| --------------------------------------------------------- | ------------------------------------------------------ |
| `localStorageProvider`                                    | `localStorage`                                         |
| `sessionStorageProvider`                                  | `sessionStorage`                                       |
| `memoryStorageProvider` / `createMemoryStorageProvider()` | a `Map`                                                |
| `createFallbackProvider(...providers)`                    | reads from the first that holds the key, writes to all |
| `urlSearchParamsProvider`                                 | `location.search`                                      |
| `urlSearchParamsInHashProvider`                           | `location.hash`, read as search params                 |

The two URL adapters rebuild the whole location on each write, so a search write keeps the hash and a hash write keeps the query string. They take one option, `push`, which chooses `history.pushState` over the default `replaceState`.

Four presets remove an argument from every call site: `createLocalStorage()`, `createSessionStorage()`, `createUrlSearchParamsStorage()` and `createUrlSearchParamsInHashStorage()`.

::: tip A factory exists only where its product has state
`createMemoryStorageProvider()` holds a `Map`. `createFallbackProvider()` and the two URL factories take arguments. There is no `createLocalStorageProvider()` — the instance is enough.
:::

## Failures are diagnostics, never throws

**A built-in provider reports its own failures and never throws.** A full quota or a refused storage area becomes a `storage.access-failed` diagnostic and the method returns its fallback: `null`, `false`, `[]` or `undefined`. It reports once per operation, not once per area.

The store's own failures have their own codes:

- `storage.serialize-failed` — nothing is written.
- `storage.deserialize-failed` — the default is returned.

`types.ts` states the same contract for a custom provider.

## Syncing with the outside

`syncEvents` is a list of window event names and nothing more. A provider declares how a change made outside this instance announces itself:

| Provider          | `syncEvents`             |
| ----------------- | ------------------------ |
| web storage       | `storage` (another tab)  |
| URL search params | `popstate`               |
| URL hash          | `popstate`, `hashchange` |

`createStorage()` subscribes **one shared, reference-counted listener per name** while at least one key is observed, and re-reads every observed key when it fires. The event carries no usable state, so the subscriber re-reads.

::: warning A known gap
A provider whose changes arrive on a `BroadcastChannel` or through an observer has no way to announce them yet.
:::

## A custom backend

Six synchronous string methods, plus an optional `syncEvents`:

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

One storage instance runs in Node over the memory provider, which is what `test/package-node-consumer.js` exercises.
