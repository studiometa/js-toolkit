# Options

An option is a value a component reads from its element. It is declared in `config.options` and written in the markup as `data-option-<name>`.

Two rules carry everything else on this page:

> **An option is an input, never a store.**
>
> **Every option is responsive. There is nothing to declare for it.**

[[toc]]

## Declaring options

```js twoslash
// @twoslash-cache: {"v":1,"hash":"14f372d9a634de58b3385eef92689ae2db11ca9dca3ea681680df1826ffd8c61","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base {
  static config = {
    name: 'Slider',
    options: {
      // The short form: just the type.
      label: String,
      // The long form: a type and a default.
      speed: { type: Number, default: 1 },
      loop: { type: Boolean, default: true },
      // Array and Object defaults must be factory functions.
      tween: { type: Object, default: () => ({ ease: 'linear' }) },
    },
  };

  mounted() {
    console.log(this.$options.speed);
  }
}
```

```html
<div data-component="Slider" data-option-speed="2" data-option-label="Gallery"></div>
```

The attribute name is the option name in kebab case: `dragThreshold` is `data-option-drag-threshold`.

## `$options` is a read-only view

`buildOptions()` defines every property with a **getter and no setter**. The value is derived from the element and the viewport on each access, and nothing is written in. An assignment throws, because a module is strict code:

```js
this.$options.open = true;
// TypeError: Cannot set property open of #<Object> which has only a getter
```

Two idioms replace the write, and which one you want depends on what the value is.

**The DOM is meant to change** — write the attribute. It is the same statement the markup makes:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e7f2f19f9bda95b6d2dbf512bfd53dadbb0f1a99d56e81a48d53ed1b2e681984","data":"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="}
import { Base } from '@studiometa/js-toolkit';

class Panel extends Base {
  static config = { name: 'Panel', options: { disabled: Boolean } };

  enable() {
    this.$el.removeAttribute('data-option-disabled');
  }

  disable() {
    this.$el.setAttribute('data-option-disabled', '');
  }
}
```

The next read gives the new value, and [`option<Name>Changed()`](#live-effects) announces it to anyone listening.

**The value was never an input** — keep a private field seeded from the option. The attribute says where the component starts; the field carries where it has got to:

```js
import { Base } from '@studiometa/js-toolkit';

class Carousel extends Base {
  static config = { name: 'Carousel', options: { start: { type: Number, default: 0 } } };

  #index = this.$options.start;

  next() {
    this.#index += 1;
  }
}
```

An option a component only reads keeps neither: it reads `this.$options.x` where it needs it.

## Defaults

**A primitive can be a default. Every other data type needs a factory function.**

```js
options: {
  speed: { type: Number, default: 1 },                       // fine
  tween: { type: Object, default: () => ({ ease: 'linear' }) }, // required form
  items: { type: Array, default: () => [] },                    // required form
}
```

- `Function` is not an option type, so a `default` that is a function is always a factory.
- A default is built **once per instance** and then kept. Two instances never share one default.
- A factory is **lazy**. Nothing is built for an option nobody reads, and a component whose attribute is present never runs its factory.
- `Array` and `Object` with no declared default get an empty value per instance.
- A literal object or array default gives one `option.literal-default` warning, naming the component, the option and the correction. The value is then used as declared and **shared** between instances.

A default is the one option value that lives on the instance, so mutating the object a factory built sticks — `this.$options.tween.ease = 'ease-out'` is kept, for that instance. Replacing the option itself does not: `this.$options.tween = {}` throws, like every other write to the view.

## Boolean options read presence

`data-option-open` is on, an absent attribute is the declared default, and the string the attribute carries is **never read** — the way `disabled` and `checked` work on the platform:

```html
<div data-component="Panel" data-option-open></div>
<!-- true -->
<div data-component="Panel" data-option-open="false"></div>
<!-- true — the value says nothing -->
<div data-component="Panel"></div>
<!-- the declared default -->
```

Update one from code by adding or removing the attribute:

```js
flag ? el.setAttribute('data-option-open', '') : el.removeAttribute('data-option-open');
```

A template must therefore write the attribute conditionally rather than interpolate a boolean into it:

```html
{# Correct #}
<div data-component="Panel" {% if isOpen %}data-option-open{% endif %}></div>

{# Wrong — always true #}
<div data-component="Panel" data-option-open="{{ isOpen }}"></div>
```

### Turning one off — `data-option-no-<name>`

A boolean option is turned off by an attribute that only has to be there:

```html
<div data-component="Dialog" data-option-no-trap-focus></div>
```

- It is how an option declared `default: true` is turned off, since removing an attribute that is not there says nothing.
- **Only an option that can hold `false` has one** — a declared `Boolean`, or a union containing it. A `String` option has nothing to turn off, so `data-option-no-label` is not an attribute and the observer never watches for it.
- **Presence is the whole statement.** `data-option-no-x="false"` is not a double negative; it is the same flag.
- It is responsive like every other spelling.
- An option whose own name starts with `no` negates independently: `noSort` owns `data-option-no-sort`, and its off spelling doubles the prefix, `data-option-no-no-sort`.

## Several types

An option can accept several types. Declare the constructors in order:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"9cc83265309fc99482b2ce73137b4ab52ab174e3e577f09daa5d363ded85cf26","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAZTQ7H4OQwTmms0QAFZNlllqskAA2LYzXYMDxAkFgpzZd4AJguV1INzuyOerxweE+ZG+9CYbE4PF8/wOMjk9DiygMmm0vD0B0M2jMFnCdgch2crncnm8LP8ciCIX4YRskWiHIUCSSqXSmWyeSoBSKcFKFWqtXqjWarQ6XUsPWYfUCg2GowmU22GKRC3hYBWa0QcO26P2ElxxwJROut1piHxAEYKdQ3tTiLStj8PIwsLyyJg+FjQRh4iqwAAzdgpRC8YDmXgN3hgZgOmutUjHFIAbnrja0wIiptrvcbffL5dUaBrjAAcm1LAAjMgAYUHaFIbVutl4AB9eABBUgkjCrsDtze1UjcZBjHtgUePO+PCFepAADmhiwRgZR1DRew8MtKxSCMTkQABmaMSVje4nheFMqQ+dNyEzels1zLR8wwPhm1bXh207F8ZgxBNTnOP0Aw2VEdgA8AW0lPEqJAS4YzJINk0wRCCGQukMRAHM8zsbDeH7LozxrOt7zHCcemnOdFxXNcNy3UhdwPI9mBPJSL1sa9b3MZ9PWIpAE3xciln9RFEAAdmo0MPFEwdQPeT9mOJUk43WDjUyQr5UL4gTMKEvgIHHSc5PnJdSFPc8VLUw9jxi9cdKvG8iKhMzzO/ZE7No0KZIYI4wNstzWLjJFvK4mkUOoLMQCIGZeHkqKa2axSz2SlSnBcNw8H3e8IAXcoYFuXhVmYexSBgXN4CiNARGYJtIrIETy14ZgwBCRpFHiA9WFYXgAClmAagF+A7LB7DAZbSAWqbeCRdYqgXJpeHLVgIAmzsqhsY4rpuuBEiMjLTl9CzKMQX8Q1otqasYmyoI8+4E2hSr3m4vzarQ+rGoSzSazxrSOuUy90oxRMSvBqzXOhvjCecpASpY6C2PxcDHkmZjoHRqwbHFYAJV4R43s0SxeAAcgAAVtTpumSc0ajqBomnFu9zD+BUizBTUuUFySG2mYF+FCCsq35YcpIbXCYBrcWtYwcWKBHETLrEod9dHXgyl4UwQFI33eCm5glHWhaloU0gux9kBkFIiheDMsYA6DkOuHW+8ZmPeJnYbfLwt4ZBYfjwnJmd55e0fAynAdZIkFAWIzzEvBKhAR5HiAA=="}
import { Base } from '@studiometa/js-toolkit';

class Sticky extends Base {
  static config = {
    name: 'Sticky',
    options: {
      // "10" reads as a number; "[10, 20]" reads as an array.
      offset: [Number, Array],
    },
  };
}
```

Each parser must give a value of its declared type before the next parser runs. An absent union option uses its declared default, or the empty value of its first type.

## Responsive options

Every option takes a breakpoint suffix, with no flag to declare:

```html
<div
  data-component="Grid"
  data-option-columns="1"
  data-option-columns:s="2"
  data-option-columns:l="4"></div>
```

- **The suffix names one breakpoint and it cascades upwards.** `$options.columns` walks from the active breakpoint down to the base value and gives the first attribute present. v3 spelled a set (`:xs:s`); v4 does not.
- **The separator is a colon**, because an option name in kebab case can contain a dash.
- **The value is derived on read.** Nothing is stored and nothing is written.
- A suffix naming no configured breakpoint gives one `responsive.unknown-breakpoint` warning per mount.
- A `matchMedia` subscription opens **only** for a component that declares `option<Name>Changed()`. A page that only reads options holds no listener.

See [`setBreakpoints()`](/api/dom/breakpoints.html) to replace the named set.

## Live effects {#live-effects}

A declared method named `option<Name>Changed()` makes that option a live effect. It is how an option that chooses a resource stays correct:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e4274cefcf8790524934869f40c7d48d8ed46c0a4709cc5357be8085bd0dc2d7","data":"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"}
import { Base } from '@studiometa/js-toolkit';

function connect(url) {
  return { dispose() {} };
}

class Feed extends Base {
  static config = { name: 'Feed', options: { source: String } };

  optionSourceChanged({ value, previousValue, initial }) {
    const connection = connect(value);
    // The returned function is the cleanup for *this* value.
    return () => connection.dispose();
  }
}
```

- The hook runs **before `mounted()`** on each mount cycle, with `initial: true`.
- Several writes in one mutation batch give **one** change, from the first old raw value to the final DOM value. A write that ends where it started is not a change.
- The previous cleanup runs before an update. Every active cleanup runs on `$unmount()`.
- Removal of the attribute applies the declared default.
- A breakpoint crossing reports through the same hook. A crossing to the same resolved value announces nothing.
- A component without the convention pays no setup cost.

The payload is an [`OptionChange`](/api/methods-hooks-options.html):

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"39cdb1c0b8379b2bab663de947bb002a2839987739584b6eabd834e6be70056d","data":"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"}
import { Base, type OptionChange } from '@studiometa/js-toolkit';

class Feed extends Base {
  static config = { name: 'Feed', options: { source: String } };

  optionSourceChanged({ value, previousValue, rawValue, initial }: OptionChange<string>) {
    console.log(value, previousValue, rawValue, initial);
  }
}
```
