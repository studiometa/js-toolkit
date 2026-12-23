# @read and @write

```ts
read: (value: VoidMethod, context: ClassMethodDecoratorContext) => VoidMethod;
write: (value: VoidMethod, context: ClassMethodDecoratorContext) => VoidMethod;
```

Runs the method body in the frame's `read` or `write` phase, cancelled on unmount. They are sugar over [`$read()`](/api/instance-methods.html#read-and-write) and `$write()`.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"cd7d9c008ffb04863950b2f03279658c6f16c32ec2dc67fae2420c646f901053","data":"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"}
import { Base, component, read, write } from '@studiometa/js-toolkit';

@component({ name: 'Measure' })
class Measure extends Base {
  #height = 0;

  @read
  measure() {
    this.#height = this.$el.scrollHeight;
  }

  @write
  apply() {
    this.$el.style.setProperty('--height', `${this.#height}px`);
  }
}
```

Every read runs before every write, once, before paint. A `read` scheduled from a `write` runs in the **next** frame; a `write` scheduled from a `read` runs in the **same** frame.

## They are leaf-method sugar: the phase belongs to the call site

::: warning Decorate a method nobody overrides
A phase decorator returns a wrapper around the method it decorates, and that wrapper is a property of **that class**. A subclass that overrides the method defines its own, undecorated, and `this.method()` resolves to it — so the base's scheduling disappears and the body runs in whatever phase the caller was in.
:::

A **template method** — a base that schedules work its subclasses implement — schedules at the call site instead:

```js
// in the base, where the call is
state.subscribe((value) => this.$write(() => this.update(value)));
```

The alternative, dispatching a decorated method through something a subclass cannot replace, was refused: it would make a decorator's behaviour depend on inheritance depth, which nothing else in v4 does, to buy a convenience no consumer has asked for.

## Stacking with `@on`

The skip is keyed by the method name, so the two stack in either order — and **the order decides what the listener calls**:

| Written                   | Schedules               |
| ------------------------- | ----------------------- |
| `@on(...)` above `@write` | the body of the handler |
| `@write` above `@on(...)` | direct calls only       |

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"08c88fe18728929292e1e9b564dbc5a9c8d4f2b263a4dab2c3404a20c79654da","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCAFssEMDDBpGgsADN2Ac0S8AQlxgBhMfIXdlAHgAqvOjTBQ4q9VrBw0pAK780EUgD5GRNg5jLDFATEaemUNVi44ABEYQVJmF1IbYLQjNz4AXjdeIgh2KAAdMHYRVzRAkvFJShAoCH4ERBAAZRgytHwYctFKspkdXmZzXlIYBXY7Ml52zv5wuEsAdw6wXnYy8d5YeXEoADpqtGYFBuRkEA4wAGtq/DQ0LDhEAHongCs4AFoXCFZLtd27A4oOxhK1mLtYEQnswsOwnrBYvFXHAnoIKhI0LtbkJWCAALp4qh2ZikBiIACMVFYEgU7SQAE4qIdSApWng0d0MdULrhEAAGKj8fAk5jOMhIckAXwo6GwvIIxHFTNMTCwpAgOFJGD4ajgmm0il2YGYQl8vDspHYYAU1WJpIlAGYqTS6YgACxMkmssngE24KlW3kCkBCkVi8gUh3S2U4PCEEjkZX0dlzSzRIQQW3MskOgCszutro91C9bMa6czAfEEsFwri4aQADZo9Q5XHFYnqCrGiwOFw+LMIlY9UYTPQJBZhzAAArqh68dJT2cauBuQrFUSkqfVWr1PCGDoCVMmBMYLpiDFjswWfae45IU7nK3XKi3e6PF7vL4QH5/TGA4FQUOCEYChGE4XxQkQDtMk3QADgLWl8CQYtmW9PBdX9J9qwpWswxoCNyXpFtMFjRp4yVLtkx7NhOB4XgxH0fIQw4fhLmYjxSLNZjZnYNjmL0XgjHwcYPC8VgfGURh2nGPwRLgAJQIxZRp1ySQyAAURISQMiyHI8gCGRklCVMAFlWkIKBokRBIklMYTxgCaT5LkxyT2U3hVKtAitIxXTslyKA0gXPTAt4RgAGpcwYhNWAgZgLG4dcSi3MQdzqBoQGs1x4k6ZheFNdpoAGSxBncyReGFcxqVIXZCgAeXEc17CtBReAAIytScyqUiqxCmQ8OQvCr1QgTFeAAQWay1rQGIZeraOUOq6gYBBE1goAY0hhhgWQ6rAKahp6I8h068xLHaeI1vYDapjlXZeAAAwWLqIAWR65s2x7dwcU1JA+s7NoUOL2rYcq0DgW8S3vFAzguF8CDuB5njeT5vl+f4AJBQrwUhaFYXhGIcoSFExCxNAcUgolsyQXMEPOF1kMQAAmT0WTLEA0qrXlWZDOtRQIpAoxlVsyIVBMDm7EBezogcxDsXgFktGgDAPDZTAnSxMICCaWUsDXzt4BwrkgBYwGQPExO8M0ADVAvMoqoAchTJr1twAgAfSM0wTIiB3LOyuJbKCey1Zdu28n96BnZ1t3gsyXgI6gKOnbD2PjjXIoUrKJW1iw3dMqaIUYCgBxqQGzpCssjroDPK0K94cR6EV5XOiwYU9Qe6ILScNAQRWfhBn4GBWEsHBzFaxXXEuKHDhhx94ZuJGP1R79f0xtAgWxsEQLAgmEWJ5EnhGBKPlzmhycpglqZJMkAHYnQZwsmfzEt2Z9c+sJ5IW8PrQXEGFjGeUFFOzJCYFXaAfAKy7CwMwbyjBBL6SgFmW+SA4KUifkhWmbN0KNFgd5bkgYUK/wFuKFmkooKCFgHgAAAkdDEjBgCNz9MoAA5BWVhvBJRJTAIOeYvAKxXk1lOXgwBCi8F4DQsQjBWG8TYqwnhEiaGf3EbwfBkgEGiMlIUSU1QcZIFAAbOA/c8AQxAJKSUQA==="}
import { Base, component, on, write } from '@studiometa/js-toolkit';
// ---cut---
@component({ name: 'Demo' })
class Demo extends Base {
  @on('click')
  @write
  paint() {}
}
```

**Write `@read` and `@write` closest to the method body.**

## The function form

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2051c755a5b06e61e3f87bd2df747a89159d0f3d254a080c3c1646a57e1f674a","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAWRgXDapEOIGms0QAFZNlllqskAB2LYzXYMDxAkFgpzZd4AJguV1INzuSAAbM9Xjg8J8yN96Ew2JweL5/gcZHJ6HFlAZNNpeHoDoZtGYLOE7A5wS43HgvD4/v45EEQvwwjZItEuQoEklUulMtk8lQCkU4KUKtVavVGs1Wh0upYesw+oFBsNRhMptsMUjzvCwCs1og4dt0fsJLjjgSiddbvTEPj8VTqG9acR6Vsfh5GFh+WRMHwsXBQTB4mqwAAzdgpRC8YDmXhN3hgZhOuutUjHFIAbnMjyckIxAA5yYsEcGx9Q0XsPBXqykoydEABmWMk+P3J4vVM0j4Z8hZxk5vNaAsYPit9u8Tvdwc++YogNBjaonaz8Bt8F4pBrkCXOMyUTU4U0wPcCAPBkMRARgnVWaAi2BEswXiJ1sRgRhuDrABlS4YCgNoligaQuBySQiAgdgoGMe8ZgxABGFdoXHQNEUQJ8ww/NDkO/aNkXXUkE2THcwPeCCviPaDYJ6QgoD4DlhX5Ex4gAEjBZgoHIyjqMYSswDrTDBWMXgKKorDeFw7wCKIki4DI0zqKcGV3BASz8MInxmF4AARAB5AFeHUqAewEZgwH4GAiN4Zg2lqSxmDQdh+DYVgQgAd28MBeFWHxjmmcKfDaMBLAgIq0DgRJvTopB6PJP8llY4NmOnd9oLU4EoCXd5hwEzcaspES033CTqGzGDTxwOwLylSRFKMYxVMiusAAlpABAAZABRJYnWiWioXxU56onX833DDwVMirr5l6oD8QG6kxLpQ9RuPcb8ymvhtpgXa7X4TRWFYZaYBrAo6zANpLAAI0zZxXBc+VeAAKiRgADOB/vqIGQZSApUZRwKOqqCJUt4Cbz14CBK2y7xeG+37eGOO5KxuXKRC87jSwZqmaZ8bxQfsHmwrkHaojQAByEQKwUNAKEZ8LWAdQNQmiMWWwgewiHYOB2ChpZKaynKb3+mAol4AifFqSmgkrVgIDS+JzHMZAAW8gA5XgACUYErMgogisZGFNYoyn6SKz1IVCIAAL3YQGXVsFISmckoAHUYChkoAEE1AASRKemxZKDGAexgXuH2jFDqfBqX0QejCRa86IUxwHgYF66HluhMVxAwbwOeqCmDg2TEPQ+IhiwVLMJwvDrPw2z7O0miqoOlcp1rtjms46DJ9SzvGO7+5hMe9MRpoN7pPguSZrm0VVLSrsaC0qjjF0/TeEMnRjIc8y3Pn4ipEX6OSoM5PA/8PLRR8v5Xgj8mgwBCslAqUUYpxQSklFK6VMq83lvlCKvAiolTKhVSuSB7qN03pOM6H4VJwJoAfOEAENxAVqqBIa4lYYXykuTT6t8+TzUWqwFaa0tqiz2qvKuw4erPjYn+HeeBLqsAPs1Jhgl7j0XomwgekFJJMB4YWOmYi0AAGFsLYVzmAPE2FMBLBaDYmAdZTFmPsd5GAfwSSJQiE5eGeAXbuy9j7P2BVA7B3NKHQI4dJpR1jvHeIidk7wzThnbOecSirQ2oXaIxd7EVwkWQuYFCTowmodBVoGAljKKPjVaEWino6NelJEeCFeBOOseUmArj3HoIiAcFoPQRTnlzB9TAHY0BdkDHLIgbA2gOJvGM7svAAA+LZCKsDlnmLoT8MAAH5RnjJSOZBy3jZQeERijVGrSXFuKEB4roYA+loAGVNTC+Mka8CaVAeWzNWY3h6OzFsMA0omWmT4SstgoH6JCBEKBTi5ntPNtc64nisoQChuUNxzQnZgD8R7b2vswTBKDoUEOycIl2yiSVGJQg4k7ASW4JJmcc750ue0zpNzulgGLv04ZF5SGJjmNIyhNV6IlLwKoR5PLKn/mJGoshmjJj/mgGJKwNhJTAClLwR4vBKyaEsLwcWAABe0nRujJEtDUOoDQmjiz7GAcwioRDFlLNqHkGqGxZTmeg/gKsFyCnrC2L8dZxZOrBOLTVtrGy8AAMT81xvYPQpwI0es5mCQy7rmyE3aKQQ2+BtaqSCowL+xl00ZppnmmNOMCh+tWHmxRLRW5lzjbajNjxuDNs1Vipse8MBpsjU2MEWac21roRhIt9Y+3NhrRVOtZTbHiqeZgRg4sqhVFjQUcWctUYqWAFO+IFaBaPCwLQVGbaJ2tvbY8fsTg4LMCQKAWIYAdZeI8JUEAjxHhAA==="}
import { Base } from '@studiometa/js-toolkit';

class Measure extends Base {
  static config = { name: 'Measure' };

  #height = 0;

  measure() {
    return this.$read(() => {
      this.#height = this.$el.scrollHeight;
    });
  }

  apply() {
    return this.$write(() => {
      this.$el.style.setProperty('--height', `${this.#height}px`);
    });
  }
}
```

The function form also gives you the [`ScheduledTask`](/api/scheduler/defaultScheduler.html) handle — its promise and its `cancel()` — which the decorator discards.
