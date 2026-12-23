# Storage presets

Four presets that each remove an argument from every call site.

```ts
createLocalStorage<T>(options?): StorageInstance<T>
createSessionStorage<T>(options?): StorageInstance<T>
createUrlSearchParamsStorage<T>(options?): StorageInstance<T>
createUrlSearchParamsInHashStorage<T>(options?): StorageInstance<T>
```

Their options are [`createStorage()`](./createStorage.html)'s **without `provider`** — the preset supplies it. The two URL presets also take `push`.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"d58eada2fe0c9c2ca9ad38566a2281c88656c081b6a190cc3c43c320a6557999","data":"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="}
import {
  createLocalStorage,
  createSessionStorage,
  createUrlSearchParamsInHashStorage,
  createUrlSearchParamsStorage,
} from '@studiometa/js-toolkit';

interface Prefs {
  theme: 'light' | 'dark';
}

createLocalStorage<Prefs>({ prefix: 'app:' });
createSessionStorage<Prefs>();
createUrlSearchParamsStorage<Prefs>({ push: true });
createUrlSearchParamsInHashStorage<Prefs>();
```

## `push`

The two URL presets choose `history.pushState` over the default `replaceState`:

| `push`  | Each write                 |
| ------- | -------------------------- |
| `false` | replaces the current entry |
| `true`  | adds a history entry       |

`true` is what makes a filter state navigable with the back button. `false` is what keeps a scroll position or a tab index out of the history.

## Which URL preset

| Preset                                 | Reads and writes           | Survives                                 |
| -------------------------------------- | -------------------------- | ---------------------------------------- |
| `createUrlSearchParamsStorage()`       | `location.search`          | a share, a bookmark, the server          |
| `createUrlSearchParamsInHashStorage()` | `location.hash`, as params | a share and a bookmark, never the server |

Both rebuild the **whole location** on each write, so a search write keeps the hash and a hash write keeps the query string.

## Why only these four

**A factory exists only where its product has state.** These four each replace an argument at every call site, which is worth an export. `createLocalStorageProvider()` and `createSessionStorageProvider()` are **removed** — the instances say the same thing with nothing to call.

See [Providers](./providers.html).
