# Decorators

**Sugar, never a requirement.** No engine ships stage-3 decorators, so every decorator here is a thin wrapper over a function API that works without it.

| Decorator                                        | Wraps                                   |
| ------------------------------------------------ | --------------------------------------- |
| [`@component(config)`](./component.html)         | `static config` + `registerComponent()` |
| [`@on(target, type)`](./on.html)                 | the `on<Child><Event>` names            |
| [`@provide(key)`](./provide.html)                | `$provide()`                            |
| [`@inject(key)`](./inject.html)                  | `$inject()`                             |
| [`@children(nameOrClass, cb?)`](./children.html) | `$watchChildren()`                      |
| [`@read` / `@write`](./read-write.html)          | `$read()` / `$write()`                  |

The service mixins have a decorator form too — see [Mixins](/api/services/mixins.html).

## A page with no build step keeps everything

`registerComponent`, `$provide`, `$watchChildren`, `$read`, `$write` and the `on<Child><Event>` method names are all there is. A page loaded from an ESM CDN uses the same framework with none of this file's contents.

## Each value decorator works on a plain field or an `accessor`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"38d5cef74c897702977c62bf0ecd866754d08ac32dfa549a9c45e56d03024126","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCAFssEMDDBpGgsADN2Ac0S8AQlxgBhMfIXdlAHgAqvOjTBQ4q9VrBw0pAK780EUgD5GRNg5jLDFATEaemUNVi44ABEYQVJmF1IbYLQjNz4AXjdeIgh2KAAdMHYRVzRAkvFJShAoCH4ERBAAZRgytHwYctFKspkdXmZzXlIYBXY7Ml52zv5wuEsAdw6wXnYy8d5YeXEoADpqtGYFBuRkEA4wAGtq/DQ0LDhEAHongCs4AFoXCFZLtd27A4oOxhK1mLtYEQnswsOwnrBYvFXHAnoIKhI0LtbkJWCAALp4qh2ZikBiIACMVFYEgU7SQAE4qIdSApWng0d0MdULrhEAAGKj8fAk5jOMhIckAXwo6GwvIIxHFTNMTCwpAgOFJGD4ajgmm0il2YGYQl8vDspHYYAU1WJpIlAGYqTS6YgACxMkmssngE24KlW3kCkBCkVi8gUh3S2U4PCEEjkZX0dlzSzRIQQW3MskOgCszutro91C9bMa6czAfEEsFwri4aQADZo9Q5XHFYnqCrGiwOFw+LMIlY9UYTPQJBZhzAAArqh68dJT2cauBuQrFUSkqfVWr1PCGDoCVMmBMYLpiDFjswWfae45IU7nK3XKi3e6PF7vL4QH5/TGA4FQUOCEYChGE4XxQkQDtMk3QADgLWl8CQYtmW9PBdX9J9qwpWswxoCNyXpFtMFjRp4yVLtkx7NhOB4VYwFeGIUjABwhAAIzIDxLhgDBQiCUwAGleP0ViOK4vReAANW8GAAHl2L1UgE1EtjONIXgAB9eAccwYG2GAoDXIoSi3K0mOcHc6gaEAACV4B+EgpkPcQSXgMo1WIPJDOyWSGJcZzOgRVx4h8+QYFYPZeAPTpwsi81DgwSwAANdK2QMoGSnTJHYVhhgc1gHDQEEwF2Qp7LgH4ipKhKSTQSwxH4Tp4kCWx7CcYqxAGIZangXhIDKEYYIGWQCM2dzHGcErbxLe8UDOC4XwIO4HmeN5Pm+X5/gAkFTWAyFoVheEYhChIUXM5isTQHFIKJbMkFzBDzhdZDEEbT0WTLEALssqteQAJjw+sCKQKMZVbMiFQTA5uxDMQ7F4YS+N4JIhJEsT1LcLM6qbfNnsLV6nRLT6fSR7lAyQQGQzrUUQYpPkSLbciOxh6iQEYTzNUwPgK12ZgAH5lAxyZtLS/SMux+1EAAdmDakCZrYn0MaZhyZwqnQ2B8UKVzRnIYoztkiYWj+wYiyWLUrjGB45HUfoJHVPE9xJJkwr5MUsgVOFjTRb0gyjPXUz1kY5irL3RoKsczppn6mA3IRzyiG8qBfLd/yIEC8bERoFO4qimLeDz2qkt4VK/YyrLdOKvKhqqzrSvKgrqq6mCGrAJqBl6eH2qmrrBhT3rLAG/LhuYUbJlgC0Oumg4jhOBbnxuFaP3W79f22tAgV2sEQLAo7griM6nh+zFsVxAk7pxxA4Lx+WkKbD7le+kPfuw3kic12ntbBmN5QN1mfQyARkjfikg0YYEdpjSWZJ6RUzvq6ImaEvpkz+qDIGX9CIM3BqRP+LMkw+hYPwJq8xXA8xgBmXY7EhaWx9tldKOxoESj5O9fG99cJKy+uxNW790ENkQP9N0kooKCFgHgAAAhyC8khGDAH6n6ZQAByCsCjeCSm4IUQc8xeAVivBOSwmFeDAEKLwXgYiT6MCRnwAW1CnYAG5jGmPMZYgYRD4CVQ0lQ/qNCtJ0PFjsexYBJTVD2qrRAoBTASDgCVPA9UQCSklEAA==="}
import { Base, component, inject, createContext } from '@studiometa/js-toolkit';

const Key = createContext<number>('key');
// ---cut---
@component({ name: 'Demo' })
class Demo extends Base {
  @inject(Key) a?: number;
  @inject(Key) accessor b: number | undefined;
}
```

## Build setup

Vite 8 transforms TypeScript with Oxc, which passes decorators through untouched, so a transform has to compile them. TypeScript 5 needs `experimentalDecorators: false`. See [Installation](/guide/introduction/installation.html#with-a-build-step).

The package itself compiles them with `@rollup/plugin-swc` and `decoratorVersion: '2023-11'`, filtered to the files that contain a decorator.

## Read next

[Decorators](/guide/going-further/using-decorators.html) walks the whole set, including how they stack and why the phase decorators are leaf-method sugar.
