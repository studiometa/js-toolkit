# provideRootContext

```ts
provideRootContext<T>(key: ContextKey<T>, create: () => T): T
```

Provides a value on `document.documentElement`, making the page-wide case the **outermost scope of the same mechanism**.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"7e3d1b4f0b72f553913a29f5590ca8e5bc02f3b2ffa53b435be03daa3fbd941d","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAkfwEMwwYANnETsAstywAeXhgrsZAPkog23Ug0QA2ABxUBMMAHM0+JLuprDMDSC69+Q5QICW/JAEYqd0t0Y1yWgC+FOjYuIgExGTKNPR4ABTcLtxwAJTsrgBWMH4AwiyxaADKGGCMkuJSbKSuhnIArmAA1pAA7mAKCvGCIgCi+gC2BmhyTTAYIvlghQDS4xUSktW1Dc1tHQqpIpVLaDVGqy0Q7QrsAD7sjbAAZq4wUAA6YM4DWBDqGWDZeQV0xaWMZRQCCMBARABK8AgAhI7BMMHY/DU8A4WFIxGcsCg7CISXqCLgAPw6Mg9TgAlk7He7FI1nqpDA7AABlcYLd+FAmQA6GLcQxg5DIEAuZrKfBoNBYYQAemlmTgAFo0BBoU1nGguWx6lBnBAhmhuFzYERpRJnNLmNM/tKsjk0FNCiUylzxQMBCAALoeqiqdRmTzCgzGUyIdwAdioBtIVhstp+VvoTsBejuSAATF4eD4/NFEGngqEcHhCCRyJG/kwWGx2D12AAJAAqogAMv0YENpspfRoAJw9vRBkzpyOWax4QROVN5zNqXz+dMABgL1DCxaiZeoFYilurABFuAbcjw+IJhOwHX85hgFlU9itLmtjhsu1GNO4FwBmAdGIehjMWaMxwifdD2PBwEBTNxp1sLM51zNMABZl0wIsIhLaJyziCJEmSNJ2DRDFYHBFV7V+egb2kMBKUULoxgmc8yLQK8KJkOQaLkRhaQPGARHidIAF5Th2Vj5CozZtkWETFCeF43g+AiiExGBiIgUiEwYKhgVBPAAAV0UU2B5HYLT6g7NAFVaJScTxBFOJgbjsRYRgERwUh2Dorl2AAOXs2k3IUpTSDgKlSxqQz1S5J4nhU1F9MC4LkXwvkYAVFxrmsF4EV4bFGHsVT2AAIwRHU4DeOB7h5Ed+SQQVhVcJoxQlKVEFleUlRVAQ1Q1LUdT1axDWNU0sHNS1CmlAKiJIi96BdNA3U9b0VFfDw0wXb9gw8cwoxjPAJuUqbGMnKD/28OCAgQ9xkNXND1xiLdbCrDgQO4I97FPSZGOYnZlgOB8jhOJQfWW0MP37QMfxDdx/22oCQGe16T0cSDwhO2CcwCTQlxCFdUMiUs7qwkBcTcyoJKwKZqnqPx3iefhWnYPj2EEsRJKotixIZgBqD8QrIAQIG4KA0hfNQ300L9wY2xAJZhmxKiOlGZ2zedEG0JDFuYWA8FldgimYHBHP85KLKUuRaTgaESGxeF2DgbghnYVpuEpJFzY4W4go1J4dw4OxEeC/innYT5vjUx0AW6AQ5HhsDT3SAB+eP8LiybVOmtB4hjt6hDkRnmbplmsD41IAG5lH1bgkFAP4DDgXUwDwNAEECQIgA"}
import { createContext, injectContextSync, provideRootContext } from '@studiometa/js-toolkit';

const DataChannels = createContext<Map<string, unknown>>('channels');
const el = document.body;
// ---cut---
// Scoped or page-wide, resolved the same way, nearest first.
const channels =
  injectContextSync(el, DataChannels) ?? provideRootContext(DataChannels, () => new Map());
```

**Parameters**

- `key` — a [`ContextKey`](./createContext.html).
- `create` — a factory, run **at most once per key**.

**Return value**

- `T` — the value, created or already there.

## Why it is the same mechanism

Because the value sits on `document.documentElement`, a request from anywhere reaches it by bubbling, and **a nearer provider still wins** through `stopPropagation`. There is no separate global registry and no second lookup path.

## Lazy, and once

`create` runs at most once per key, and **nothing is created at import time**. A page that never asks for a key never builds its value.

## It cannot be disposed

A root provider outlives the instance that asked for it first, because it is page state. That is the point: the first component to need a page-wide channel should not own its lifetime.

This is what replaces `withGroup`, which is not ported. For a scoped set of peers, use [`createGroup()`](./createGroup.html) with an ordinary [`provideContext()`](./provideContext.html).
