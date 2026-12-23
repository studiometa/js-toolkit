# @on

```ts
on(type: string)
on(target: typeof window | typeof document, type: string)
on(child: BaseConstructor | string, type: string)
```

Binds a method to an event source, in place of the `on<X><Event>` naming convention.

[[toc]]

## Every form

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"49ec32f4a578086565ecf9b6d9fc58c96e042655389db718540a2fd2861c2394","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCAFssEMDDBpGgsADN2Ac0S8AQlxgBhMfIXdlAHgAqvOjTBQ4q9VrBw0pAK780EUgD5GRNg5jLDFATEaemUNVi44ABEYQVJmF1IbYLQjNz4AXjdeIgh2KAAdMHYRVzRAkvFJShAoCH4ERBAAZRgytHwYctFKspkdXmZzXlIYBXY7Ml52zv5wuEsAdw6wXnYy8d5YeXEoADpqtGYFBuRkEA4wAGtq/DQ0LDhEAHongCs4AFoXCFZLtd27A4oOxhK1mLtYEQnswsOwnrBYvFXHAnoIKhI0LtbkJWCAALp4qh2ZikBiIACMVFYEgU7SQAE4qIdSApWng0d0MdULrhEAAGKj8fAk5jOMhIckAXwo6GwvIIxHFTNMTCwpAgOFJGD4ajgmm0il2YGYQl8vDspHYYAU1WJpIlAGYqTS6YgACxMkmssngE24KlW3kCkBCkVi8gUh3S2U4PCEEjkZX0VXqzWYHXWA0KXYcsQYuAAfmUACUYq4oPoLVaFAFdfrbPYnAleAAfXhadGSACSJVJZCybYc5hg2xgUGqtXqeA0+HYrCgAjmessrl44QAXhhVr2aKRLJcYBgx7wAEZb3M9XjG027Xg90R9vcDEbDUbjXfHhZrQgOMonmDVgIbDUnstrMmSABMADszrWq65LBsy3rssInKSAgAbiEgwahnE4ZINB0bUHKcaKom1Aqo0jBqhqZDprwACC/CxMCYhdjQQjKJgOAQLIjHMeWIJgOxMBCGBJJkm6lLnC6+COp6LJso0TEsUJIliZhQaCsKeG7kgUlEdx8rxkqFHJlRNFptqVh6jYOi7CMsiFsoVbWsgeKtrwQ5bIG45EuBSAAKwABywbScnugpyGNI5GHnIG2HaWGemICFhkkY0Jnkck7JLrw0RCBA4n2ogwUejJcEReVSFKSABVFZpEpJbp4qIAAbOlsaZWRByUSALAcFwfCzBENkwEYJj0BIFhjQACqmljpHNC1uIUxQPmUdYTnUDQgIYHSLqNMAJueqF5pIk1mBY+yescSCnPFVw3HcDzPG8nzfL8/yAqxpqHBCx3QrCTz4oSIB2mS9IwRV4X6VFtVbY1FLNaKKXkvSnXGT1SY+gNnA8LwYj6PkIYcPwlwkx4RnKCTszsOTJN6LwRiznAHheKwPjKIw7TjH4rMBMdGLKLNuSSGQACiJCSBkWQ5HkAQyMkoRLgAsq0hBQNEiIJEkpgs+MAQ86z/OGyY0toCLYu7lLGKy9kuRQGkvCZA7eS8IwADUgWEwmrAQMwFjcGtO6E2A21To02uuPEnTMLwf2awMliDObGK8MK5jUqQuyFAA8uI5r2IBJ5WjNqdCxdYhTAdF7p+qECYoxReWtaAxDJXbRyqeZcDAIs7zoTpCvrIudgAxXTnb0eWl+YljtPE/dzguRm3gABl+5gQAsa/twua+Tg4pqSLvs8Lgo/snmwafoTd1BHCcZwXNcVC3PcjwvO8XwQD8fyYj9II/rgkhEDOECIY4JBRGILEaAcSg38hJCUUEnQw1dBBeGPoxDcgSogFBuFUatSjDKYiXUFQJl6uZfqidoB8HqrsZgjBO7KFVhABwepbYy2UPLPy4MAoUmCoFMK8EMF4GYNgrCuCUb4QpIFTGpFyE41VCKP6ZA+BMN4CwthMAOEMAQSVckwVobUkqkFERjRO7iN5HgnSBCIzkignI7qCizI+itLuWQopOiaPYRbCOu19qdAAFSBLXt47RFs17BNWOLUgHj+CdBGGqeA+Yb5oHnsKModR+AOGHlAHwUwIA106Fo4ebiyCo0Al+dofdRBuMApCemnRGBwCcPgZOfdCpaO4LeDshUVid0sGwwCvNLBlNiZ46JswgQzDJpcAIUATysDpuTAInS9QOCwKs1hepagLDAGPQoyBVaRAAHK8FLLIMgEh4l4kYG/V6LxIQwH9pqXYhV1xznCLsVwCh4Q7SeAAdRgCeJ4DFZpdieGEnR3BipknRuVYxsMKSIS9LVKFvikbWOSq1CCbpHFkNMjlKibB8Z8CJiTFpJ4hBrEpjzOUNNwYOCpTSkATMDZs08N4M0xs+a8H2mbdRTQmXUrQNCl2ctHaKyCKYFWER1btGgNHOIutpX0HZUbEZps4CCwtsoIVzLRUW3ttw52rtuEe29r7Mg/tA48BDhtMOfi8BKtjh0jW0B2kVwthnQYUBs5jwLp0VyCge5z3bqksORTJ6Xgbk3Cewa94RqMqGhc8chTLyHiPMeE864XRGvMFN6TF7psHqvXgG8y7b13r68th9j5oFPr3C+EAr6sFSXAO+hw7ooCflaF+BAXof3et/X+300BAkAWCAGUIYRgLLMq5ETxoHYlxASPRkFyToNQRFLdNVMHhyRuVfB0iiExixs4olVD3VQFoaJCAuwTyMN1bwfVIroVcMdrCgiEFBHbqavfRSPoTyWLhiGGx0jyQdWIUZeRhK+rUWUa0VRqS9XCrWDor9iAILQSERFX9e68AWMPVItGwV8VZQoa4mJcTOivvQximoO08ABN4MEtedHDUYkiYE6J7iJk+XEOkzoLbXgxDKFolehTEkjD1BdVOAAJQwqsAAyvBZCuCEAAcksJSkVqTbz8ssJ3VYlh5AjFTW0A6+h1OkCEFkJYEgo02a0zptDZQKnVw2FaHIB49iFEOccs5FyrlgBuXcwdb0nkvLIG8iAHzWBfJ+X8+ogLgWgvBU8Dj0LMMQQdAi2SEppIEcaFlhjPJQPHpSj+8j2MXFMBJUNMO0gB5QBcsXa0ARqYt2rGy4wphpqWDrAECWl0Bu8EUypiW1J60BEM6NsNdZ2ZctCC1+Tvrs5GACMGgc5yRxrazmQfQEs3BSvFiEdsatr0upVWdlIhmAgzmXvtv1h3/DdetDti5z2NvHdNRK92XsfZkRtUHe1pRHVUEnLteN7WQ17qAisf8fcS0LlXI5W8Fyrx+ksEINh6xQuc1gFGte7ld4tNkPIWgmwYjhHM9E8tfRDSxTXnfCGBF6TSURWgsxIAsFI2hpVwhNWL3weoTe/Kd6cyMGANE2AVPJQlhHO+t2PC2e4PJCgrnEUiuop9PwEDiABfgaq7I6DGUCXZXg1gRDu4+BlzoMoMAR9/zkTVw6exuHTEAeiiAe3tADdG+xRGCCGMzekIo4o4lg0CZjJo7t2QOiJr9bDRN5TU3RLpyWqn9P9bVpFFDhcjDkOmONFmswDAIPeBjGlgU8tRMLluCOxbNwu9M4vb3OvP3u8NjTBHtp3gog4BrCEoUE0Yg4cHTgH6D415jyxS24U+OHA7CEz4ieX8LhbAI9PJ0Fwg8YQSVZ3wh0EE2qe9KjzwvZWcGB5ahGB0ZGw/nrg5QvGjWxDNeXm11uNYpj0ve7oAYH1lNAtuoMNvNjNNntNhiLNqzBAYNuoEtpzGaI9vON9q9ltrDp9ntutodsdqdsrBdnKldvOkiIkKqndgLO2KtrgaQJtgAdgbIOgXQb9sao7BakDn7AHKDvng6nzoxpHCADDj/lMLrtvkjmmi1pmujvHljqaDjnjpMoTrvgdCTniGTg4BTuwFTgiLTseFaAzlmA5COHACzphlJEYgVlhjzvweVsiiRkLk/rBpbq/mLreoVBCNLgPuXpXgrhLtSAoLHFAInipIJGxBxGkB+nkOYW6L+lrv+sVjUAbghA4fflKE4U4i/rjNbnECoqQHwNbhXtwcoEOJcJAHsjEYyH+objzoUSDskThMboQqbmes4ZRvVtHnbtRhMtEAEUEYnsAVdAgXqC7GNPoHWPNBqGzAEAANLwEAGjHbZg6kj+GjD9EMZQ7ThSHGZ1HcHry7GBzd5CZeShaZysgLjGawCHBzidZygLiyDqhCBRoo795rwAAkokawphR+iC7obUwY8RFI1UuuzqzyaxNAwR1+EiKRYGQe+kUGrRmRLheueUoRpArEwkHE5hUEcRVhGuPOaJGJ6kDRqRSAbU6RiJFu7RUepKYc+gRkvE/Eqk4RokAQJMtEYAtKKOXEcojJhJakHEtxOADKHJjMQBrMSBXM1BT2tB+g/JLJQgbJvOOAnJIAJ2gQt2sq8w8qms12rgesaq920paBsp8pmJrJvA7JKplMf2KuHBVqpAIOdqvB4O/BmxUcpBNAbqCqqaKc/S3qbe/q+chcCaZ8fpEa1cveuaZQsat4whgENaxmyaZ8yOUhaOI42a0a6c+algYZNcxaUhZaFaW8O8iaB8dQR8XGKaVel818AynaD890vaT0r8EWn8H0P8X0/846v0U6ICs68Inpi6y6sCq6YMaugUUEnOVhu6IJjQthOC+JsJd+SAp6JCz+yJuUo0ZpxJ66QUUE+WJikYBJAk6JApokyRWKK57UwuWRTAbhEuHhMAXhBxC4fhvR4JY4IRp5RJgplpypEglMTM3CmGgUUM5+OugGhGl5pJWGoelJEedWFkNuyGr5ygwAhQvAWFGcAECgtwjuzuZAAA3IUJKJhv8dOUedDIka+TBcubYquWuTBkidSf1A1jHt0fEqsYERCQMfMXWKMXWOMeoJMQ8OqXMcnjNAmktEsS6SsR+TxV+RsSXiAKgRcd6q+fsT4dwUcVGkOKGNaMeJcWCDcX/jgPcY8c8S1q8R8SKt8eRZuhBcCVBR6X0bxVCbyEuYLhGG6HihkVSZHqTNuT+eeRpLwr8W1DhtUUuYkTuViUjF5U0RGGBbeZuTSe/mAMTCADJuwOuDALSnujyTxHxJvLskKWaCTDlXlWKczIZpKWaAAOK1msDMH6AACqXYOi6pSsMqRB2pJBOs+pFB6qvATVLabArVHVXVtp5qgODpTpwcclmSB6Ahu012ccCc16nq/p6cgZMWwZQasOha4axmkZtcZ0MaP8caCxiZ3qyZvckhGa6Zo8hQOaF12ZM8ZcRavQhZco68pVVaZZdaVZKZzara7aDZ3aD0z8z078b0X8n0f8AIPZk6/0/ZwM4CC6e4S6+yK68C4VJUbUyC5+s5LlvOK1dhkGsFTF5uiFl6Xgw8ANCwygAKlaCwvAAAZGZTAIyWDWwIZk6o0CxmxkzdxgPqmHRFuIyfHKzSWYTCeKJs4APtbPPIUr3kzfLYresGks8i9ZyWAEcqcvHiFmFvckOlFrRDnO8p8uCEllDqliCmChCrLbsk8EzTCnue1FBGftUT7YkUzckT7d5WSalaxYwA+XQrIF4cZn4WNa2onlNc3sBZ+p7W1PSIeUipBT7rIIHbBbiqHYFQhrkUhvkShrwInVyKnfSKFNUfhnOSAERo9J5UHUlQRI/ghbVpem/hxXxlxXHWwHxZJZYDoqMV1csWUP3awEXqtXgJPT6gdsPK+RqdcUUG3L3rPivGITWlgOEGgM5vpphlBHyJYUeeSFnbVJPdPZTS3XCbgg4v5XTX1LHhMhXVUMXoIcLSEq/Q2lEs/VxdJskuhOaOtNSF5HqKUpxZ0PWXeOsJYDkZknxL3h1bwDopYE7QEEsPTG0laFMrAJYAzSCGwkmnKH6QuH/fAK+LvceC4GA5MGMh5rYAcgbYFsbSMKFjALcmbZFkLNFlbXFjbd8iyMliiECo7Rlt/R7QTWSFOVUYCdRfXd/bnfRdIm6PBeuW0YXexWSplbTLMgVbrkVTzXxMDZIOVQysshTKyuKeMPVcoJPa1aLGMl1QQb1WEMQT6XqeQbdiNfY7KY4zEtNWwQDpasDtwc6etK6Ste6XVJ6RtWLttRGntTnAdQsXmV6unGdTMO9RdLGc3AmrdenPdUMI9YPM9ZmdGYdAWnmQvD9RmkWaLUDRWfWo2kMHzW2vWQcI2T2o9P2lw+2SOl2cjROqCGjYDAOZjWQVArjaOfjWrsgriUeaTT7gudCbfgxbggXUhSAAzZsE08LPlHs2/TPY0CLWzRCIcz/TxiMOOqQFvvHI5CbbvmrQdCY70EEMwL5PTurWc/5sw0bcFmw6bW2YOSQLw7FvFolkI/baI+ls7WzclpWTLIfQ/ufjXYka88kWs9IgieoyxYXRHZLgoNHd6rHc1YnuihiJESrofZORBTzjaAlViybps13TkX6LbmXRS0c3M+SefnXWTY3ZTUyzimo8xQFVs93V0b3Z0JfRbEniATNCPUtGPUtaNWS8pYIXPUk94UUYHMvR86vRPp0BvaIYBomjvfEPvZ3D8SVFBEfRBefT6LK5XU3UgtTe3bi+K5euQxotsuEi69E5/aEn6zomLT6wA7Jmku2vmZksxDkpsPkjQ73iUrxuUs4JUt+DUtbPUsdI0h7C0kKJ6gnH690u2MIH0tG0MmvXAT6zg8oYuPTHMpsIshY1slohsm2zstvPsr84bUFiOI85w8Cxba8tbQlrbVC/8jC07ZCiG0aofcFFuoCTCYkVy7oq6xSMK8lXyJKGDIILAHgAAALRleGz7KCab1SaZSqdhpLoVMlhHmlPHSgjyPC8DICaa1BpLuSaYeSSiLU5mPmFJD1jS8AYUrC8AvB8rnU3v97dsmDQGmPc0WXCDjZKZp4IecaSCqwwhjxYWHsf6aYWOaZ8AMLqJrt8DACSiYW8D4dgCMDaZubEenhPr7OlZ2ygdUf61YWQcTyOQBAmtcCrCwPU4jTma4c0cEeftwDfsBCEezJMf8BeF+68B+FX7seUe/PcdPDNwo4BBnhyGdCAAoBNuBtJYJALzB1omr3kvcSBgJYGvKUeUWACztR7R/R3FaJFe7wJphyUx1AC+dpXq++WCYpZCRiHKSFQqc7Bp1xxB9pzmi1np+eHlMZ1GXlD3gdEZAvlGkvT3nceJ25x54qd5752ogF7q2+coApeseF0V7J759F5x9RzxzWeNawAVx/kzbJ1VTAEx1HTLjHXY+q+F9/Y165x/q87J0R3wESwNyS0N21+S3O5SxR5x2RVQEAkgKAMnkPlgo0GkiAJKJKEAA=="}
import {
  Base,
  component,
  on,
  type DelegatedEvent,
  type GlobalEvent,
  type RefEvent,
} from '@studiometa/js-toolkit';

class AccordionItem extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'AccordionItem' };
}
// ---cut---
@component({ name: 'Demo', components: { AccordionItem }, refs: ['dots[]'] })
class Demo extends Base {
  // The component's own element, typed from HTMLElementEventMap.
  @on('click') a(event: MouseEvent) {}
  @on('submit') b(event: SubmitEvent) {}

  // A ref, named as it is declared.
  @on('dots[]', 'click') c({ index }: RefEvent) {}

  // A child, by name — imports nothing, and the payload stays `unknown`.
  @on('AccordionItem', 'open') d({ payload }: DelegatedEvent<AccordionItem>) {}

  // A child, by class — the class is the type, so the payload is typed.
  @on(AccordionItem, 'open') e({ payload }: DelegatedEvent<AccordionItem, 'open'>) {}

  // A global.
  @on(window, 'resize') f({ event }: GlobalEvent<UIEvent>) {}
  @on(document, 'click') g({ event }: GlobalEvent<MouseEvent>) {}
}
```

## The one-argument form

It types its event from `HTMLElementEventMap`, so `@on('click')` hands over a `MouseEvent` and `@on('submit')` a `SubmitEvent`.

A name **outside** that map is a component event, whose detail only its emitter knows, so the handler declares the type it expects:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"2a206f4b93525a5a4ee5978ad8d9311de12dd10f41cd3e01d28eb67da75cc57e","data":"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"}
import { Base, component, on } from '@studiometa/js-toolkit';
// ---cut---
@component({ name: 'Slot' })
class Slot extends Base {
  @on('content')
  inject(event: CustomEvent<{ content: string }>) {
    this.$el.innerHTML = event.detail.content;
  }
}
```

## A name is a child or a ref

Resolved **children-first**, so the handler is typed as `DelegatedEvent` or `RefEvent`.

A **ref is named as it is declared**: `@on('dots[]', 'click')` for `config.refs: ['dots[]']`. The rule is one rule — the declaration spelling refers to the entry, and the property spelling is used where a name is derived from it.

A mismatched `@on('dots', 'click')` gives a warning at bind time when the other spelling is declared. A name that matches nothing stays **silent**.

## A class resolves to its merged `config.name`

It lands on the same delegated entry as the string form, so the two behave identically **at runtime**. They differ in what they can type:

| Form                           | `target`        | `payload`               |
| ------------------------------ | --------------- | ----------------------- |
| `@on(AccordionItem, 'open')`   | `AccordionItem` | typed from its `$emits` |
| `@on('AccordionItem', 'open')` | the annotation  | `unknown`               |

**Only the class form carries the payload type**, because only it has the class to read `$emits` from. The string form's event name is a plain `string` as far as the type system is concerned, so annotate it as `DelegatedEvent<AccordionItem>` and narrow the payload yourself:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a9be3b39d290d487d2c6b907ee64801e4d2150446a5c037d4bb6d10d69d1918d","data":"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"}
import { Base, component, on, type DelegatedEvent } from '@studiometa/js-toolkit';

class AccordionItem extends Base<{ $emits: { open: { height: number } } }> {
  static config = { name: 'AccordionItem' };
}
// ---cut---
@component({ name: 'Accordion', components: { AccordionItem } })
class Accordion extends Base {
  @on('AccordionItem', 'open')
  byName({ payload }: DelegatedEvent<AccordionItem>) {
    (payload as { height: number }).height;
  }

  @on(AccordionItem, 'open')
  byClass({ payload }: DelegatedEvent<AccordionItem, 'open'>) {
    payload.height; // number, with no cast
  }
}
```

::: warning A lazy child needs the string form
`@on('Child', 'open')` imports nothing. **A thunk is not a target**, and both the overloads and the runtime refuse it — so a lazy child is exactly the case that trades the typed payload for the deferred import.
:::

## Globals

`@on(window, 'click')` types the event from `WindowEventMap` and falls back to `Event`. It goes through the same binding `onWindow<Event>` uses: **bubble phase, one listener per mount cycle, removed by `$unmount()`**.

**Nothing is reserved in its string space.** `@on('Window', 'resize')` means the child named `Window`; `@on(window, 'resize')` means the global. That is the escape from the reserved `onWindow` prefix.

## Any other `EventTarget` is refused

By the overloads, and by a `TypeError` at runtime. A decorator is evaluated once, at class definition, so an arbitrary target could only ever be a module-scope value — and binding a component's lifetime to one would be a leak with no way to see it.

## It checks the annotation; it does not replace it

A decorator cannot infer a method's own parameters: the method signature is checked **against** what the decorator expects. So annotate the payload either way — with `@on`, the annotation is verified against a real target instead of being taken on trust.

## Stacking

The skip is keyed by the **method name**, so `@on` stacks with itself and with `@read`/`@write` in either order:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"60d2288e43480be04acd3c4f9e39ce2cbea2f2304c73c303cd302ee6a4f95706","data":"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"}
import { Base, component, on, write } from '@studiometa/js-toolkit';

class Child extends Base {
  static config = { name: 'Child' };
}
// ---cut---
@component({ name: 'Demo', components: { Child } })
class Demo extends Base {
  // One method, two events.
  @on('Child', 'open')
  @on('Child', 'close')
  track() {}

  // A phase decorator nearest the method schedules the handler's body.
  @on('click')
  @write
  paint() {}
}
```

See [`@read` / `@write`](./read-write.html).

## The function form

The `on<X><Event>` method names. Identical behaviour, no build step. See [Events hooks](/api/methods-hooks-events.html).
