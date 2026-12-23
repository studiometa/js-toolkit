# injectContextSync

```ts
injectContextSync<T>(el: Element, key: ContextKey<T>): T | undefined
```

The nearest provided value, synchronously, or `undefined`.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"536e365f9bbcb203269555f2644ff79573d7f4cd78619db18910525760b65bdd","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAiIEMAbAVxiJ2YPgFsARmXYAfdnzCwAZgEswMKJRBsupBogBsVHjDABzNPiQBWKmh2mYekN364jq3IgAMVRvh1cjDTkBgC+FOjYngTEZJo09HgAFLzKXHAAlOyqAFYwQQDCLAloAMoYYIwAPCISZAB8STA8QgCixqImaBTsANYwGEJFYCUA0gM1YpKk9RlCtdMycgowKmpQADpgyqJYELrZYHmFxXRlFYyaUBCMCIggAErwEDwk7BYwwjA68BxYpMRlLAoJxeAJ2HALvgAZA+HAeBgevt2KRHHxSGB2AADeRKDxQLEAOniXFMd2QyBAPFUvU0+DQaCwcEQAHoWTk4ABaNAQF69ZRoQlsPhQZQQTp2QmwIgsrhYZQs5gjM4s3L5NDDErlSqE+miHggAC6hqo2l0SAAjAAWIwmcyWRAWgDstnsjjwapOyvo2su7jUSB8ID8ASCcUdVvCkRweEIJHItjOTBYbHYzSEAAkACoAWQAMu0YJ0RpozXoAMwAJltZgsSGr1DdTmammpAe8vn8pECwSQVaj1CisdiCeoSfuStT40G7E1Z2nkzqM1LdnNiHLhipdrr69dpAcTmnrY8gc7od76/0A8wMfucbiicSE5THBcAnmUykslxq3xK50ehWi6W61g6NiNvu7r3G+bhUieiANiG3ZhiEkYRIOt4xPG8Tjs4OjLHi6z/muVjAcYoFIAAnHuB54D+azqMe7aIV2PbhtaoQmsG0DRJOr5gp8AC8hzHBqpw+hcTQ8D004ZAA3FsWzKIo7BJDB7CCZpBG/usWTAFs7DsGywgQOw/yArApDsIAKATsIovA8Ow4iBL0SJWdcJkWKophbKEmgSlwSCgGcJhwGKYB4GgCChKEQA=="}
import { createContext, injectContextSync } from '@studiometa/js-toolkit';

const Key = createContext<number>('answer');
const el = document.body;
// ---cut---
const value = injectContextSync(el, Key);

if (value === undefined) {
  // no provider — fall back, or do nothing
}
```

## When to reach for it

When the answer is **optional and the caller has a fallback**. `undefined` means "no provider right now", which is a different statement from `$inject()`'s "not yet".

The canonical pair is a look-up-or-create:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"0c92f0e0b5343e8c7b24bed4e0d912c31365ccf5976d3f7ffff10e94cb490746","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAkfwEMwwYANnETsAstywAeXhgrsZAPkog23Ug0QA2KgJhgA5mnxIAHFTRr9MDSC69+Q5QICW/JAAYqd0t0Y1yWgC+FOjYuIgExGTKNPR4ABTcLtxwAJTsrgBWMH4AwiyxaADKGGCMkuJSbKSu+nIArmAA1pAA7mAKCvGCIgCiugC2emhyTTAYIvlghQDS4xUSktW1Dc1tHQqpIpVLaDUGqy0Q7QrsAD7sjbAAZq4wUAA6YM4DWBDqGWDZeQV0xaWMZRQCCMBARABK8AgAhI7CMMHY/DU8A4WFIxGcsCg7CISXqCLgAPw6Mg9TgAlk7He7FI1nqpDA7AABlcYLd+FAmQA6GLcfRg5DIEAuZrKfBoNBYYQAemlmTgAFo0BBoU1nGguWx6lBnBAhhYubAiNKJM5pcxpn9pVkcmgpoUSmUueKBgIQABdd1UVTqJAARgAnDo9IZjIg/QB2cyWax4G0/S30R2AnR3f1eHg+PzRRAAJmCoRweEIJHI5j+TBYbHYPXYAAkACqiAAy/RgQ2myh9GgAzFHhSGjEhc9HSFYbIInGnwxm1L5/MP3AXqGFi1Ey9QKxELdWACLcCy5Hh8QTCdj2v5zDALKp7FaXNbHDZdiy+xAAFj9wYMQ/DI+oMY2Puh7Hg4CCpm4M62Jm845rm77LpgRYRCW0TlnEESJMkaTsGiGKwOCKp2r89A3tIYCUooXRjBM54kWgV5kTIchUXIjC0geMAiPE6QALynDszHyBRmzbIsQmKE8LxvB8eFEJiMCERAxGJgwVDAqCeAAArovJsDyOwGn1B2aAKq0Ck4niCLsTAnHYiwjAIjgpDsDRXLsAAcrZtIuXJCmkHAVKljU+nqlyTxPEpqK6f5gXIrhfIwAqLjXNYLwIrw2KMPYynsAARgiOpwG8cD3Dy0b8kggrCq4TRihKUqILK8pKiqAhqhqWo6nq1jcIaMDGqa5r0dKfkEURF70M6aCuh6XoqK+GgAKxmAOP5hn6q2vuOeBjYpE30VOkFftBc7ZgEn6IauKHrjEW62FWHDAdwR72Kekz0YxOzLAcD5HCcSjeotSARv2ujrf6/7bbGETPa9J6OBB4Qnd4sEBJoS4hCuyGRKWd0YSAuIuZUYlYFM1T1H47xPPwrTsDx7D8WI4kUSxIn0wA1D2QVkAIEDcFAaQvmoGh+u4J3g6GSA9qOO0RJUR3I7OWYLogJgIfNzCwJWrAcHYCOBbxTzsJ83wqQ6ALdAIchw6Bp7pAA/A7uExeNymTWg8S229QhyAzTO08zWA8akADcyj6twSCgH8ehwLqYB4GgCCBIEQA"}
import { createContext, injectContextSync, provideRootContext } from '@studiometa/js-toolkit';

const DataChannels = createContext<Map<string, unknown>>('channels');
const el = document.body;
// ---cut---
const channels =
  injectContextSync(el, DataChannels) ?? provideRootContext(DataChannels, () => new Map());
```

## From a component

`$injectSync(key)` is the same call with the element filled in.

::: warning It answers for right now
A provider that mounts later is not seen, because there is no request left pending. If mount order is not something you control, use [`injectContext()`](./injectContext.html) or [`subscribeContext()`](./subscribeContext.html).
:::
