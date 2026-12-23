# createStorage

```ts
createStorage<T extends object = Record<string, unknown>>(options?: StorageOptions): StorageInstance<T>
```

A typed, observable key-value store.

```ts
interface StorageOptions {
  provider?: StorageProvider;
  serializer?: StorageSerializer;
  prefix?: string;
}
```

[[toc]]

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"3b52781a9fd9477467122dfbda2de7ef27f9adf8be383feac2c5901ec2013118","data":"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"}
import { createStorage, memoryStorageProvider } from '@studiometa/js-toolkit';

interface Prefs {
  theme: 'light' | 'dark';
  seen: string[];
}

const prefs = createStorage<Prefs>({
  provider: memoryStorageProvider,
  prefix: 'app:',
});

prefs.set('theme', 'dark');
prefs.get('theme'); // 'light' | 'dark' | undefined
prefs.get('theme', 'light'); // 'light' | 'dark'
prefs.has('seen');
prefs.keys();
prefs.delete('seen');
prefs.clear();
prefs.destroy();
```

## The instance

```ts
interface StorageInstance<T extends object = Record<string, unknown>> {
  get<K extends keyof T>(key: K): T[K] | undefined;
  get<K extends keyof T>(key: K, defaultValue: T[K]): T[K];
  set<K extends keyof T>(key: K, value: T[K]): void;
  delete<K extends keyof T>(key: K): void;
  has<K extends keyof T>(key: K): boolean;
  keys(): (keyof T)[];
  clear(): void;
  subscribe<K extends keyof T>(
    key: K,
    callback: (value: T[K] | undefined) => void,
    options?: { immediate?: boolean },
  ): () => void;
  destroy(): void;
}
```

The two `get` overloads are the whole difference between "it may not be there" and "here is what to use if it is not".

## Observing a key

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"d99b7d55d59b11e79868b98b3639cddb90fbbef75d642aea9f19bf6f3f23884e","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAgFdXOAjORqQCWvGInYAKAJTsAvAD52RCEKiUQbAIakGiAGxUANjDABzNPiQBGK1TTbTMXSG5w+A4aPWGhYXIgAGKkZ8bU1GGnJ9AF8KdGx/AmIydRp6JhY2dixSGAAzOHEAZTQIUk1HAElWezBGGAAeAAVcgvl1LR0kACYgkGMzCyQAVjsHJzwc/IQjX38+kLCIlMRe2PicPEIScjs6ZwkAWydCKBkSsoqYaq06xpbp+QA6N35BEUaAHWp8GGPv+QSADWMAw4m+Fj+MG+FHYjE0hkMvHCQPEEiICM4YnY3x8pnwaG+7AAPjiQFBtECiaTuLA8nMznJFMpVLCIFg0EJMgB+YqlcqOIrud6iADyHK5rCkaJkCiUKjUVCgEEYCEQIFF/DIJHYLBg7BBGCe7AAapj4OwLJoOHAyEIEUIAF76yHsOCaY7sbT62A+HYwKC6u5PVIVNXIZAgXJoTikVjqACqPDenhgIYAuumqJ1dN0DP0TOZLIgAJxjUiOZyvDwfbxzJALULlZZRPPragJLbJXbUfZ4CRYMLHSIyDGGLHg/pCfGEkAkskU0hUuc0sB0hkdexdRDDWwFwbF0bUcbOMdYut+HrBJvhSJIADM7cwm3V2xSe3S6oxpHYysYnGOMA0HEAARFUAJMBglRVNUQAAKjggADAB3XxlWQp4/wgoDEIQ9ho1jVgvXw/IyBMepLQgS1fl/cDAI4ZggM0Bl2F8aj9VQtcIAwz4wF45AAFkQIAOXYAAlUjcjudMJAJNAsEKAB6RTYBIQx2TIJ5DggR0hERTQnjKUwVJgxSAHUYF4RSAEEmkqcy0O4kz/3oqRN20XQ9AAdiMQshkQAAOctKzwLD6Ivfx72vJY70QAAWJ9O1fbtUj7dUB1IDSdAwGQwJcyDMLoyCAFFjHo8QAAkABUBIAGVKqEgPUP9YKqmiEMQsKSrKyDcLgkjNCgABaFhDAwbJMpwbLdTydj2Dy7COF8SI8nCfUCLjOA5oa+jqOtVittdTKIA4GAeqAma5q6i6JDyMp2DoD0sGMWFXQaAlDkMRQzsajg7p/aq6to/KgLgKQnl4/ihNEiS8jI6TZLQeSlJUmA1KyrSdL0wwDKM5y4HMyybLsxSFvo5zFp2yC3OzLddC8/MBiLawjy3EL1WutAqaa2ZL0QKKQEWZtYqsR84g7F8kh2VLPxADKsswGRAdq0VSCKE0AHFubQTDrU0W1gPm0UBJKYQzAEzQsGamC8EEkTxMk8iYBkuSFMQZTVLOjHtN0/TDIrfHCas2z7OV7WVL1g2aY0OmkBLbpfIPJAfOPCsJg5yOJl5yLouFlZuhLRLJbfHs0gONC6Fy43Td8UwLawZA2DN0x03EJva/nWl8g3WmPOsAI+iZ/zWZPPBIWOCKH1z28VnvLyi8SEuZYOQdymHMhR3NSc8QJakF0pPeu/pPxFRjvvECsAIgv3Zmd2C9OQDPXBs6nwWbxbJA4uGBeu2lj8V8mmQRW7ALgChgEKFMHxxSckyE8IQhxjhQHtDQXk7BeAQAgMYTQYBO5rm7ifdy25RZHiHsWMsqd2YgHgYg5Bz8px8yPELGeUQEpZkFtARIjEsiuGFKmOQE1pgvF4R8CQvF2DsAAOTjxgBIigYjJBP1lIoYA8jxGc0KiDLm50dYUnsAbJ40j+FP3YNybkkid5oAkQAbnkbEeRwBWIIIDLQ8QaBSBYnYHYsAUgrHqGHJoJAoB9gmDgJKMeCBojRCAA="}
import { createStorage } from '@studiometa/js-toolkit';

interface Prefs {
  theme: 'light' | 'dark';
}
const prefs = createStorage<Prefs>();
// ---cut---
const unsubscribe = prefs.subscribe(
  'theme',
  (value) => {
    document.documentElement.dataset.theme = value ?? 'light';
  },
  { immediate: true },
);
```

A [`Signal`](/api/context/signal.html) is created **per key, on the first subscription**, so a store nobody observes holds nothing.

In a component, hand the unsubscribe back from `mounted()`:

```js
mounted() {
  return prefs.subscribe('theme', (value) => this.apply(value));
}
```

## `destroy()`

Releases every subscription and the shared sync listeners at once. A store that outlives the page needs no call; a store scoped to a component does.

## `prefix`

Namespaces every key in the underlying provider, so two stores can share one backing area without colliding. The prefix is the store's business — a provider never sees an unprefixed key and never adds one.

## `serializer`

```ts
interface StorageSerializer {
  serialize(value: unknown): string;
  deserialize(value: string): unknown;
}
```

Defaults to `jsonSerializer`. Failures are reported, not thrown:

- `storage.serialize-failed` — **nothing is written**;
- `storage.deserialize-failed` — the default is returned.

## Syncing with the outside

`syncEvents` on the provider is a list of window event names and nothing more. `createStorage()` subscribes **one shared, reference-counted listener per name** while at least one key is observed, and re-reads every observed key when it fires.

The event carries no usable state, so the subscriber re-reads rather than trusting a payload.

::: warning A known gap
A provider whose changes arrive on a `BroadcastChannel` or through an observer has no way to announce them yet.
:::

## In Node

One storage instance runs in Node over the memory provider, which is what `test/package-node-consumer.js` exercises. Nothing in the store touches `window` unless a provider's `syncEvents` asks for it.
