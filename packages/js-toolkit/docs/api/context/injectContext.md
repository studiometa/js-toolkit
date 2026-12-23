# injectContext

```ts
injectContext<T>(el: Element, key: ContextKey<T>): { promise: Promise<T>; cancel: () => void }
```

Asks the nearest provider for a value, once.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"d9ddb6a94a28816a7302f1d37139fefd08b93b0808a56d3fddf08591852e92fe","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAi1IgFsBLODETsACt36CAPGACuPAEZkAfJRBsAhqQaIAHFQA2MMAHM0+JAHYqaTcZjaQXXgNwG+YXIgAMVRvk3qjDTkugC+FOjYngTEZKo09EwsbOyM6mCMMPrCABQAlOwAvErsRBB8UKoaWkgAjFYghiZmSABs1rb2TOmZ+qr67p4+IH4BQXGI9eGROHiEJOTWdA456gPqcAXuAFYwQQDCLAlo0nKKpEo5WcIAooY8RmgU7ADWMBjCh2DHANLvpwplHlhMAADpgdiQzjiFzCMTOKSyQEXADc4KhqR613Y+SKJTKFTRYFC4L4PCwEC07B2ezQX2OqigEEYCEQIAASvAIPoSOwzDB2B5NPAOE4iBUYFBSmsZAKAGaU9gAAzeGCVz0gAHd2IrNfgjOx1NDiBLSOD1FgcJo4AA6dgAFXwAnYpBgAEdZSlnSwYABaOCENDCfnsOV8UgpdJwTVkdiCNBoQxwPn640SAXpKDg108WLJkOuj0im3g8GOgVOdNxmwYZM4MBQdzGdh6viGQUQY3i2Ckdh0ARoW3KtIZLL5JUumC5kj5/xocH1xsmSdFyMN9hM+AdsxNw1y4KGiFRmOkG3xdTGVnIZCNdwvVT4BNYOCIAD0r+2cF9aAg3JefDQG02BkRteHsdQbVgIhXwtPhX2Yb5llfGkDiOZYbUfHg+gAXWwqhqm0AAmPRGiMUxzEmABmDpSDsBwULpNDEjcDwkGGUZSECYIkGI6ZqCiOZYkWahliSVgOGxAAJe0AFkABk7inR4qhsGpEAAFkIgwyJaRAtOoToHCyfpBjY3x/E48YQk0vjMFmNl5jiJZEjZBCUj+D52HpZYPIBc4VHw1TtHU9pSOaCjqIM2iujZDyTNY7xzLGbiNNaUI8JGaBojcjhgDTFxnhHXp2FCIpqTAXZUMQ+grn0Z4PLyFFVAeGwkFAZYjDgPgWDwQcQFCUIgA="}
import { createContext, injectContext } from '@studiometa/js-toolkit';

const Key = createContext<number>('answer');
const el = document.body;
// ---cut---
const { promise, cancel } = injectContext(el, Key);
```

**Return value**

- `promise` — resolves with the nearest provided value.
- `cancel` — withdraws the request.

## It never settles when nothing provides

**A missing provider means "not yet", not "no".** The request stays pending, and it resolves when a provider appears and replays it — which is what makes mount order irrelevant.

If you need an answer now, or none, use [`injectContextSync()`](./injectContextSync.html).

## From a component

`$inject()` is the same call with the element filled in, and it returns the promise directly:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"38df78da63ca9f0a489c75f256c632998b5cdc60933b87191965b4052d475c5a","data":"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="}
import { Base, createContext, type Signal } from '@studiometa/js-toolkit';

const CountContext = createContext<Signal<number>>('count');
// ---cut---
class Output extends Base {
  static config = { name: 'Output' };

  async mounted() {
    const count = await this.$inject(CountContext);
    return count.subscribe((value) => {
      this.$el.textContent = String(value);
    });
  }
}
```

::: tip The pending request is unmount-scoped
`$unmount()` cancels it, and a new mount runs `mounted()` again and asks again. That is why `mounted()` is the right place: a component that outlives several cycles asks once per cycle, and never holds a request for a scope it has left.
:::

The [`@inject`](/api/decorators/inject.html) field decorator asks once, at construction, instead.

## It is one-shot

`injectContext()` and `$inject()` resolve with the **first** answer and stop. To follow providers as they come and go, use [`subscribeContext()`](./subscribeContext.html).
