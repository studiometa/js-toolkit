# Getting Started

`@studiometa/js-toolkit` v4 is a data-attributes driven micro-framework. You write classes, you add `data-*` attributes to your HTML, and one registry mounts the two together.

One sentence carries the whole design:

> **The registry is the framework. The DOM is the component tree.**

An instance exists because its element is in the document **and** its class is registered. Nothing else creates or unmounts an instance.

## Installation

```bash
npm install @studiometa/js-toolkit
```

## Hello world

Declare the component in the markup with `data-component`, and expose the elements it needs with `data-ref`:

```html
<div data-component="Hello">
  <button data-ref="btn">Say hello</button>
</div>
<script type="module" src="./main.js"></script>
```

Write the class, and register it:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4f272d9eb668a2e5a4b5ff441ee160a6cc605e60ccc990e71d92e9e92a6853ca","data":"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"}
import { Base, registerComponent } from '@studiometa/js-toolkit';

class Hello extends Base {
  static config = {
    name: 'Hello',
    refs: ['btn'],
  };

  onBtnClick() {
    alert('Hello, world!');
  }
}

registerComponent(Hello);
```

That is the whole setup. `registerComponent()` puts the name in the registry, and every `[data-component="Hello"]` element in the document gets an instance — including the elements added to the page afterwards, by a template, a `fetch` or another component.

## The four things to know

### 1. Mount and unmount follow the element

The element enters the document, the instance mounts. The element leaves, the instance unmounts and stays on its element, ready for a re-insertion. A **move** is one unmount and one mount of the same instance, exactly like `disconnectedCallback` and `connectedCallback` on a custom element.

There is no third state. A component never declares that its work is over.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"0051d8ff6f45f4c1c3f297af3abc7559d82e1827464b43739eef9b69595bc487","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAeTA/EOIGms0QAFZNlllqsNlsZrsGB4gSCnNl3gAmC5XUg3O5IABsz1eODwnzI33oTDYnB4vn+BxkcnocWUBk02l4egOhm0Zgs4TsDlBLjceC8Pj+/jkQRC/DCNki0VZCgSSVS6Uy2TyVAKRTgpQq1Vq9UazVaHS6lh6zD6gUGw1GEym2xRRIA7Is4WtEDDtsj9hIMcdsbjrrcqYgAIxPF7UN4U4hUrY/DyMLBcsiYPhomDxRVgABm7BSiF4wHMvBrvDAzFtFdapGOKQA3OZHk5wSiABwAZh9YBWfqJiJ2ew8RdLKVDJ0Qg5Al0jhIepMT5I+KfIaZpGazWhzGD49cbvGbre77vmMKWw/h/vHQY8p9BmKQi+X+Kj9yxp3XmCbgQ27UiiICZtmdjHoCwIFlccAADIQMwsBQBWABGdRLMwYBXjMKIxjGi53iO8xPpOBBcEhKEwFAc7vJCEbfquWIAUmW5fLuYGMLaqzQHmsHxJYEBtNEtGMNwFZEBA7B0VQ4ruCACHsMWMD8Bggg+IQEA5BQvC2jh9i1Lw6E+NuLZQLAYDxLwACyzAhKQPRtKQYC8MwvgwDhbRYLwxaibcXRgOYjC2O5bkzPiIQQMWvCrDAlh8KszD2KQokiBEcXeHW8i8AABgAJKJwmiWgEl5bwgAoBOeGDArwtjmFwtX8Ig5jVrWTV1SVYlQBJlbtbWoRgK055lvWrA8u5ADuzBNFl7BwPEBXHOUallQAyt0ADCEQ0PQ3Adm5g28E57SuaNKTjS0bToXA/AtqZjCMEQbBtDAfA6MYla8IAZAS8I8B0Df9bVgAAgqE4QqjEbKKK27n6ewtDHCdzmuSIU1XPYc2xIoIhsBEKS8FNTT4LwTRwOYEBTWAenIzhISRK0ratcFR01t1NC9XwVZs7Wp0uW5yBwD5ZBCSJPUSXpfWfd9f2PGMh2DV2br4UgRGMbC95+t61BIhRHO0fRSA61+BLRqxCaAe8wGcdQ6bgQeOBQQJILxPB1GoRhWFebhKsQjGRLnJrpEPORYHu8hqFG4gvZMWb9xEWxQGUjudt7g7kG5jBrsRzRaEmd7OF4RCWL9jrJEPgsusTuHVGR4bRzzjGQemz+8zyxc0DW1YNgisAor/X5miWLwADkAACVqdN0yQmjUWEWqPh3mDKIj5mq7IDzzNbTGg7D8ENM6Tf3r4VqP+aj/9y9HbnqGTcWbCqNf7Pi5zfXb7WKm8IwqwLW7dd5z4PzVyitaxlF+llHwU1bA5CyilfSbQRppTchEEEvAnZyCWLaaIQNf6LVvrRSaaA0owFAY8TsTheLMCQKAHGcAgp4EqCAR4jwgA==="}
import { Base } from '@studiometa/js-toolkit';

class Once extends Base {
  static config = { name: 'Once' };

  hasLoaded = false;

  mounted() {
    if (this.hasLoaded) return;
    // … the work that must run once per element
    this.hasLoaded = true;
  }
}
```

Read more in [Lifecycle](/guide/introduction/lifecycle-hooks.html).

### 2. Refs are live, and handlers are delegated

Each `$refs` property reads the DOM on access, so markup that arrives later is found with no refresh and no `$update()`. `on<Ref><Event>` handlers are delegated from the root element, so a ref that appears later needs no new binding.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b302cf57c1d43962fe801961c7e4d742f9cdccb9af822e3d47307ddc6193de22","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAGXYrSc01miAArJssstVhstjNdgwPECQUcTogAEwXK6kG53JAANmerxweE+ZG+9CYbE4PF8/wOMjk9DiygMmm0vD0B0M2jMFnCdgch2crncnm8DP8ciCIX4YRskWiLIUCSSqXSmWyeSoBSKcFKFWqtXqjWarQ6XUsPWYfUCg2GowmU22yMJAHZFrC1ohodskfsJE5su9sSBLtdbpTEABGJ4vahvcnESlbH4eRhYTlkTB8VHNBVgABm7BSiF4wHMvBrvDAzBtFdapGOKQA3NXa6QYMXDbxm63kGMO2BHqC3UgABwAZm9YBWvsJCJ2ew8RdLKRDx3es4juPxMYTpPeBFT5HT1Mz2a0uYwfHrjf7aBb8/HM2Rc0nc4X8OoiNX4ANqKoa/pGeLRvc6wkkmZIfGeVLIiAWY5nYd68N2vZNs+g5jG+4KxrGS4wvOcJ+sugYeBhCDou8EI4lGBJ+tBmCwaeXwXohjA2qs0D5sCzQRAAkjQlhwAAwhw/A5IwwC8McsC0LwjwVlWYC1nJih0BWzBgBgI6PNwFZEBA7BQHhyKYqc5zET+cbhgGAFCSJ4mSbqWTblO9HgYxmLMcmcHsdQGZIVg1zcWQfDyVpvA6Rg5lIJisZ0TZpHJQ5iFRbQW4Yl+e4MTGsYen5rEUueQWXiARAzKEYBwPUMAVmJER1Us8VYtO1lLCRvpen+K6IUWLXAR5DxeQekHFSepUIUw3GEFAfBNbV9XxKwEApIw8RbVAzDJNpulDoZvDGaZTguG4eBeD4ABU10AAaDSta0bdwd23U+u3sPwvBzdAvAQG0RSAyIzA/fAcCpD4tS8KsPiPUs8TmOYyAALIACIAHK8AASj2ZBRPwMBjIw+rFGU/QwGtOCkPElgQAAXuwrBCPEtgpCU51wCUADqMAAEYlAAgmogklPDMAlM9AD60xoF93BtZi065V1tm7uleDPdl7wLHl3kFb5iYsVN8EcUwoV4uFpCRZptD7XFrrvglEIqz6SBpf+GW29r8xjRBSDTr5kwRtAJ5WDYwqyQcSm8MWmiWLwADkAAClqdN0yTGjUdQNE0icjuYfwygWqpsiKladrLX01Ru3IV2ptYPg1ScFonFCdjWVEVsgidNDAolDonky8GUMNSndQ53XJIgW/YEDFmPPi7dhfOA83O3JFUGE6KYIB9wPYy752jwFw3Tn9y5X3SbJmVKXwqnqeLq3rYwD2uTAUBySJvAACTAJljw7rcBHDWR45gxxUG4swJAoBYi1S6GAPAlQQCPEeEAA==="}
import { Base } from '@studiometa/js-toolkit';

class List extends Base {
  static config = {
    name: 'List',
    refs: ['items[]'], // the `[]` is part of the attribute: data-ref="items[]"
  };

  onItemsClick({ index }) {
    console.log(`clicked item ${index}`);
  }
}
```

Read more in [Refs](/guide/introduction/managing-refs.html).

### 3. Options are a read-only view over the attributes

An option is an **input**, never a store. Every property of `$options` is a getter that derives its value from the element and the viewport on each access.

```html
<div data-component="Grid" data-option-columns="1" data-option-columns:l="4"></div>
```

```js twoslash
// @twoslash-cache: {"v":1,"hash":"28f6b127d8a5806775c302289187078ba149445b2e7ae14f701f8ba6848b97cd","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Grid extends Base {
  static config = {
    name: 'Grid',
    options: {
      columns: { type: Number, default: 1 },
    },
  };

  mounted() {
    console.log(this.$options.columns); // 1, or 4 from the `l` breakpoint up
  }
}
```

Every option is responsive with no flag to declare, and to change one you write the attribute. Read more in [Options](/guide/introduction/managing-options.html).

### 4. Children announce themselves, parents listen

A child never reaches for its parent. It emits, and the parent hears it through the `on<Child><Event>` convention, resolved against the names in `config.components`:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"665df98a7ed69c47a6df93b9d64111ca11fa6a5a094bd33ae071012c3efb4588","data":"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"}
import { Base, type DelegatedEvent } from '@studiometa/js-toolkit';

class SliderItem extends Base<{ $emits: { select: { index: number } } }> {
  static config = { name: 'SliderItem' };

  onClick() {
    this.$emit('select', { index: 0 });
  }
}

class Slider extends Base {
  static config = {
    name: 'Slider',
    components: { SliderItem },
  };

  onSliderItemSelect({ payload }: DelegatedEvent<SliderItem, 'select'>) {
    console.log(payload.index);
  }
}
```

`$emit()` dispatches a real, bubbling `CustomEvent`, so a plain listener hears it too.

::: tip A handler named by convention is not typed by convention
The `on<Child><Event>` name is resolved at runtime, so TypeScript cannot infer the parameter for you. Annotate it with `DelegatedEvent`, `RefEvent` or `GlobalEvent`. The [`@on` decorator](/api/decorators/on.html) does not remove the annotation either — it checks it against a real target.
:::

Read more in [Events](/guide/introduction/working-with-events.html).

## Where to go next

- [Installation](/guide/introduction/installation.html) — build tools, CDN and the subpath layout.
- [Components](/guide/introduction/managing-components.html) — declaring, registering and nesting components.
- [Philosophy](/guide/concepts/philosophy.html) — why one registry, and what was removed to get it.
- [Migrating from v3](/guide/migration/v3-to-v4.html) — every breaking change, with the replacement for each.
