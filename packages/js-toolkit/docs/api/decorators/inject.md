# @inject

```ts
inject<T>(key: ContextKey<T>): ValueObserver<T | undefined>
```

Field sugar over [`$inject()`](/api/instance-methods.html#inject). **It asks once, at construction.**

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"22fe34ebba7d5443a08dfc11a81175ed966e3bf642fce6f98101ff8fc413c123","data":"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="}
import { Base, component, createContext, inject, type Signal } from '@studiometa/js-toolkit';

const CountContext = createContext<Signal<number>>('count');
// ---cut---
@component({ name: 'Output' })
class Output extends Base {
  @inject(CountContext)
  count?: Signal<number>;

  mounted() {
    // The request may not have been answered yet.
    return this.count?.subscribe((value) => {
      this.$el.textContent = String(value);
    });
  }
}
```

The field type includes `undefined`, because the request is asynchronous and the value lands when a provider answers.

## When to use it, and when not

| Situation                                                      | Reach for                                                  |
| -------------------------------------------------------------- | ---------------------------------------------------------- |
| the value is there for the whole life of the instance          | `@inject`                                                  |
| the consumer must be able to wait through several mount cycles | `$inject()` from `mounted()`                               |
| the answer is optional and there is a fallback                 | `$injectSync()`                                            |
| the provider comes and goes                                    | [`subscribeContext()`](/api/context/subscribeContext.html) |

**`@inject` asks once, at construction.** `$inject()` from `mounted()` is unmount-scoped: `$unmount()` cancels the pending request, and a new mount asks again. That difference is the whole reason both exist.

## A plain field or an `accessor`

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"3413985aa73eb35c370a73202eebbd6ae4ec0d8fab9ee7812c092d9e9043a1ab","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCAFssEMDDBpGgsADN2Ac0S8AQlxgBhMfIXdlAHgAqvOjTBQ4q9VrBw0pAK780EUgD5GRNg5jLDFATEaemUNVi44ABEYQVJmF1IbYLQjNz4AXjdeIgh2KAAdMHYRVzRAkvFJShAoCH4ERBAAZRgytHwYctFKspkdXmZzXlIYBXY7Ml52zv5wuEsAdw6wXnYy8d5YeXEoADpqtGYFBuRkEA4wAGtq/DQ0LDhEAHongCs4AFoXCFZLtd27A4oOxhK1mLtYEQnswsOwnrBYvFXHAnoIKhI0LtbkJWCAALp4qh2ZikBiIACMVFYEgU7SQAE4qIdSApWng0d0MdULrhEAAGKj8fAk5jOMhIckAXwo6GwvIIxHFTNMTCwpAgOFJGD4ajgmm0il2YGYQl8vDspHYYAU1WJpIlAGYqTS6YgACxMkmssngE24KlW3kCkBCkVi8gUh3S2U4PCEEjkZX0dlzSwAeQc90ztuZZIdAHZndbXQA2T0stmNDNZhgB8QSwXCuLhpAl6PUOVxxWJ6gqxosDhcPizCJWPVGEz0CQWMcwAAK6oevHSs4XGrgbkKxVEpNn1Vq9Twhg6AlTJgTGC6Ygxk7MFn2nuOSFO5yt1yot3ujxe7y+EB+fyYoCwKgocEIwFCMJwvihIgHaZIAKwAExFrS+BIB61BepWIC6v6r71hSjZhjQEZIVKModrGjTxkqvbJv2bCcDwqxgK8MQpE0ijGqw+hgA4QgAEZkG4HiXDAGChEEpgANISfoXEKDxfECcJ7hpMoABq3gwGmgl6qQCYKdxbAqUJIm8AAPrwDjmDA2wwFAm5FCUu5Wuxzj7nUDQgAASvAPwkFMJ7iCS8BlGqxB5I52Q6axLjBZ0CKuPEMXyDArB7Lwx6dOlmXmocGCWAABrZWyBlAxU2ZI7CsMMAWsJmIJgLshT+XAPxNWIBUkmglhiPwnTxIEtj2E4aDNQMQy1PAvCQGUIzwQMsikZs4WOM4zUPlhT4oGcFzvgQdwPM8byfN8vz/MBIKmmBkLQrC8IxClCQou5HFYmgOIwUSuatih5wuuhiBllhFY+u9nl1ryAOhs2pFIFGlGYNRCoJgcfYhmIdi8FotloEkphSZIsnyYpyn8eZ6k5r1raMoDxbA+SAPMt6eB45IhPJtDSCw02ooIxSfLtij8q0T2ySqouZCYHw1ZYJmuzMAA/Mo5OmZTalZNZZX2RVNP2ogAAcToM2hDZg2zjTMNyga88R8PiogSFuiLnY0d2GMMSAA7MXwVqkbIoqdOrvHGCutmXJACxgM526lLwodeYejQAIL1QL7BBV4jWdAsaz4OaGBgEK6qQA4lhwA4+n8JaWATdj23wUgRuFmbpbllbzQmbiPPOw7AtO0hRtu6j4tez6vtDqxHmcT3Zla2JEnE8kckYMZSka6pIkabw2m53pBlGaHC8WTrdkOU5W6uesbEccnPntYFnTTHNMBhTjkVENFUCxbn8UQESmtRENBf55SyjlXg4CepFV4KVC+FUqr41qvVDqjUG4tTag1LqKx4L9RLkNXo2MxqbW6oMX+M1LDzVQbmZaq1YAWnGltA4RwTj7TfDcY634zp/gAldNAQIbpgnApBR6yU4ivSeJDTE2JcQEl+rTIWoNqSM1bJ3HC0jbaEVNnDQeEYkYxjFp7JMPoZA4w5gTaSIRcZWLQGvDeFNt7UwUYbck5JTYqPNhSFm2EfQWK5rWAivIdH8xbELUeRj0YmKYKKQa8xXBy0zArTEgk1bz01mfaq5UdgGzJO45RQMLasxwoJLRwSB5hIdAYqikS6KS0YoOFiAcyBB0Gonee4dqpRwgDHOON92mb17jUbyeB04jEztnOK+d2hFxLvgMuEAK7mmrnAWu7B67NTgE3P6kZ6aeI7pbHCSc+4hJIk7B0bZYKCFgHgAAAhya8khGDADmn6ZQAByeWmZ3m8ElNwQoI55i8C+WUUw05LB4V4MAQovBeC3OkYwfxti+AqzSYM0+7gADcMK4UIqRSTegKL+BxI6qQXgqSBmOKptrLJesdjYrAJKaot0baIFAGC2wzU8B9RAJKSUQA==="}
import { Base, component, createContext, inject, type Signal } from '@studiometa/js-toolkit';

const CountContext = createContext<Signal<number>>('count');
// ---cut---
@component({ name: 'Output' })
class Output extends Base {
  @inject(CountContext) a?: Signal<number>;
  @inject(CountContext) accessor b: Signal<number> | undefined;
}
```

## The function form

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

The `await` form has no `undefined` to handle, which is usually the better trade.
