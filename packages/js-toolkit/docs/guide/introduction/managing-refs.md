# Refs

A ref is an element of a component's own markup, named in the HTML with `data-ref` and declared in `config.refs`.

**Refs are live.** Each `$refs` property reads the DOM on access, so markup put into a component is found with no refresh, and no detached element stays in a list. There is no `$update()`.

[[toc]]

## A single ref

```html
<div data-component="Dialog">
  <button data-ref="close">Close</button>
</div>
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"ef8d0f941128be49ce25737b940cf58fdce4cb82bae0d147a6eee603a9d9b6a6","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = {
    name: 'Dialog',
    refs: ['close'],
  };

  mounted() {
    this.$refs.close.focus();
  }

  onCloseClick() {
    this.$el.removeAttribute('data-option-open');
  }
}
```

A plain declaration selects `[data-ref="close"]` and gives the **first** match.

## A list of refs

**A list ref keeps the `[]` in the attribute.** The suffix is part of the name, in the config and in the markup:

```html
<ul data-component="Tabs">
  <li><button data-ref="tabs[]">One</button></li>
  <li><button data-ref="tabs[]">Two</button></li>
</ul>
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"16a120ca6a47e7c3288a89dddfead26686a1d56bf501ed440bb8493b03b62824","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrzSZgAIwQU22DEQAFZNlllqsNlsZrsIZ5gaCssd3gAmC5XUg3O5IABsz1eODwnzI33oTDYnB4vn+BxkcnocWUBk02l4egOhm0Zgs4TsDkOzlc7k83kZ/jkQRC/DCNki0VZCgSSVS6Uy2TyVAKRTgpQq1Vq9UazVaHS6lh6zD6gUGw1GEzBMwhRIA7Is4WtEDDtsj9hInNlsbjrrcqYgAIxPF7UN4U4hUrY/DyMLBcsiYPiAkHxRVgABm7BSiF4wHMvBrvDAzFtFdapGOKQA3NXa6QYMWjbxm63kGMO2BHk5prNEAAOADMPrAKz9RMROz2HiLpZSocxSDnIEukcJD1JifJHxT5DTNIzWa0OYwfHrjf7aBbC/H4PmU/ni4R1CRa7gA2Yphn+B74lG9zrCemBngQF7UiimbZnYD68N2vZNq+g5jB+7pIDGMbLrCC7wv6K5Bh4GHoqBUIRhBR7QQmsHvPBXxXkhtqrNAeZovEET5nAADCHD8DkjDALwxywLQvCPBWVZgLWUmKHQFbMGAGAjo83AVkQEDsFAeGTjG6w4iRv6xjGFGAQJaIiewYnbic070QS0ZYjBSbnux1DpiAmbXFxZB8NJam8BpGDGRCMaQsRSykX6kI2SiYW0M57zfvueLufcRFeXBlKXn514gEQMyhGAcD1DAFZCRE1VLNFBGetZFlkd6/6riiRaNSBO4PG5kEbAVrFFYhTBcYQUB8PVVU1fErAQCkjDxGtUDMMk6maUOum8PphlOC4bh4F4PgAFTnQABr1C1LSt3BXZdL6bY5vBTdAvAQG0RQ/SIzDvfAcCpD4tS8KsPi3Us8TmOYyAALIACIAHK8AASj2ZBRPwMBjIwBrFGU/QwEtOCkPElgQAAXuwrBCPxOwlMdcAlAA6jAQIlAAgmoACSJRQzAJT3QA+tMaCOdwzWxp6CztX6e6BoB90ZfMQ1HjGnnMd5bGpiVSFYEFPQhSpMnbVFbomXM5zy0gyVdZRIBparg3ZYeHkzo8kz7tArFWDYIqSQccm8MWmiWLwADkAACVqdN0yQmjUdQNE0kcjuYfyyoJarsqKladuLb0bmWPIF0ptZPrVUeCZHFCdjW1EVsgkfJCCQ6R5MnaPBnFd2SCDliRJpt0HJfCKcpguLctjBXW3vAACTAGljy8AA7lwviOTkMBQFd3AjjWjzmGOVBccwSCgLEVVdGAeCVCAjyPEAA="}
import { Base } from '@studiometa/js-toolkit';

class Tabs extends Base {
  static config = {
    name: 'Tabs',
    refs: ['tabs[]'],
  };

  onTabsClick({ index }) {
    console.log(`tab ${index} was clicked`);
  }
}
```

`$refs.tabs` is an array. The property name never carries the suffix — `tabs[]` in the declaration, `$refs.tabs` everywhere else.

::: warning The two spellings must agree
`config.refs: ['tabs[]']` matches `data-ref="tabs[]"` and nothing else. The opposite mistake — the suffix missing from the attribute — gives one `ref.mismatch` warning per instance and per ref, naming the component and both spellings.
:::

## Ref boundaries

By default a ref belongs to the **nearest enclosing component**. A ref inside a nested component is that component's, not yours:

```html
<div data-component="Slider">
  <button data-ref="next">Slider's own</button>
  <div data-component="SliderItem">
    <button data-ref="next">SliderItem's, not Slider's</button>
  </div>
</div>
```

### Naming the owner

A ref can name the component it belongs to, and then it crosses boundaries:

```html
<div data-component="Slider">
  <div data-component="SliderItem">
    <button data-ref="Slider.next">Slider's, from inside a child</button>
  </div>
</div>
```

`Slider.next` passes every boundary **except** another `Slider`, so the nearest `Slider` wins and a nested `Slider` shadows its parent.

The namespace is written in the markup only, never in `config.refs`, and the name elsewhere never carries it:

| markup                     | `config.refs` | property     | handler       | decorator          |
| -------------------------- | ------------- | ------------ | ------------- | ------------------ |
| `data-ref="next"`          | `'next'`      | `$refs.next` | `onNextClick` | `@on('next', …)`   |
| `data-ref="Slider.next"`   | `'next'`      | `$refs.next` | `onNextClick` | `@on('next', …)`   |
| `data-ref="dots[]"`        | `'dots[]'`    | `$refs.dots` | `onDotsClick` | `@on('dots[]', …)` |
| `data-ref="Slider.dots[]"` | `'dots[]'`    | `$refs.dots` | `onDotsClick` | `@on('dots[]', …)` |

The namespace goes **before** the suffix: `Component.name[]`.

## Event handlers

`on<Ref><Event>` handlers are **delegated from the root element**, so a ref that appears later needs no new binding:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"3bdf67c303849c2f465f2537139ede3e8782b487dacf2038abac5c39ddcade53","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Todo extends Base {
  static config = {
    name: 'Todo',
    refs: ['items[]', 'input'],
  };

  // Fires for any `items[]` ref, including the ones added after mount.
  onItemsClick({ event, target, index }) {
    console.log(index, target);
  }

  onInputInput({ target }) {
    console.log(target.value);
  }
}
```

The payload is `{ event, target, index }`:

- `event` — the DOM event.
- `target` — the ref element the handler matched, **not** `event.target`.
- `index` — the position in the list, or `0` for a single ref.

Events that do not bubble — `focus`, `blur`, `scroll`, `mouseenter`, `mouseleave` — are delegated from the **capture** phase, so they are heard all the same.

In TypeScript, annotate the payload with `RefEvent`:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"ff7770e73d390dced5a0fbae1ffedcd785b0633b47fcff06cb3b2e577ae765a0","data":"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"}
import { Base, type RefEvent } from '@studiometa/js-toolkit';

class Todo extends Base {
  static config = { name: 'Todo', refs: ['input'] };

  onInputInput({ target }: RefEvent<HTMLInputElement>) {
    console.log(target.value);
  }
}
```

## How the live read works

Ref lookups are cached, and the cache is invalidated by a counter that the framework's own MutationObserver increases. Reading that counter drains the pending records with `takeRecords()`, so the read is current even inside the same task as the mutation. Detached elements are never cached.

The practical consequence: you never refresh anything.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"8aa8822094fa4da01d7a21a5dc227ad5005ef74bdc819d801656fa8a091ce10d","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class Todo extends Base {
  static config = { name: 'Todo', refs: ['list', 'items[]'] };

  add(title) {
    const li = document.createElement('li');
    li.dataset.ref = 'items[]';
    li.textContent = title;
    this.$refs.list.append(li);

    // Already there. No `$update()`, no re-query.
    console.log(this.$refs.items.length);
  }
}
```
