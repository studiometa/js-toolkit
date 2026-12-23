# Configuration

`static config` declares everything the framework needs to know about a component before an instance exists.

```ts
interface BaseConfig {
  name: string;
  components?: Record<string, BaseConstructor | ComponentImporter>;
  refs?: string[];
  options?: Record<string, OptionDefinition>;
  mountStrategy?: MountStrategy;
}
```

[[toc]]

## `config.name`

**Required.** The name the registry registers under, the token `data-component` writes, and the prefix of every instance's [`$id`](/api/instance-properties.html#id).

The name comes from the **merged** config, so a subclass that extends a component and forgets to rename registers under the name it inherited — and collides — rather than under `undefined`.

## `config.refs`

The refs the component declares. A list ref keeps its `[]`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"597d6ac4a3f47f224d98aa0e7b916add9439cf4470a0d73666f95c0f60c0cdd8","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrzSZgAIwQU22DEQAFZNlllqsNlsZrsIZ5gaCssd3gAmC5XUg3O5IABsz1eODwnzI33oTDYnB4vn+BxkcnocWUBk02l4egOhm0Zgs4TsDkOzlc7k83kZ/jkQRC/DCNki0VZCgSSVS6Uy2TyVAKRTgpQq1Vq9UazVaHS6lh6zD6gUGw1GEzBMwhRIA7Is4WtEDDtsj9hInNlsbjrrcqYgAIxPF7UN4U4hUrY/DyMLBcsiYPiAkHxRVgABm7BSiF4wHMvBrvDAzFtFdapGOKQA3NXa6QYMWjbxm63kGMO2BHk5prNEAAOADMPrAKz9RMROz2HiLpZSocxSDnIEukcJD1JifJHxT5DTNIzWa0OYwfHrjf7aBbC/H4PmU/ni4R1CRa7gA2Yphn+B74lG9zrCemBngQF7UiimbZnYD68N2vZNq+g5jB+7pIDGMbLrCC7wv6K5Bh4GHoqBUIRhBR7QZM+7QO8IBWDYIrAKKvCPLwxaaJYvAAOQAAJWp03TJCaNR1A0TTCSO5h/LK+YBGyigcqoladtMaDsPwoQlmWPI6WAtZ1sBFbCWpwkUJ2NbURWyDCRwrR2SJyQgkOHnCVgzCRKwcA+ZMnaPCOY5ULayRIKAsRgHAXRgHglQgI8jxAA==="}
import { Base } from '@studiometa/js-toolkit';

class Tabs extends Base {
  static config = {
    name: 'Tabs',
    refs: ['list', 'tabs[]', 'panels[]'],
  };
}
```

See [Refs](/guide/introduction/managing-refs.html) and [`data-ref`](/api/html/data-ref.html).

## `config.options`

Each entry is a type, a tuple of types, or an object with `type` and `default`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"774d76721604e7c9f4569ebabd7a6623dc8d30fff2e10b41e7ef32554538303b","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class Slider extends Base {
  static config = {
    name: 'Slider',
    options: {
      label: String, // short form
      speed: { type: Number, default: 1 }, // primitive default
      loop: { type: Boolean, default: true },
      tween: { type: Object, default: () => ({}) }, // factory required
      offset: [Number, Array], // a union, in order
    },
  };
}
```

The five option types are `String`, `Number`, `Boolean`, `Array` and `Object`. `Function` is not one, which is what makes a function `default` unambiguously a factory.

See [Options](/guide/introduction/managing-options.html) and [`data-option-<name>`](/api/html/data-option.html).

## `config.components`

The declared **family**. It does two jobs, and neither is ownership:

1. it registers those names when this component registers, so one `registerComponent()` call covers a whole tree;
2. it gives the name set that `on<Child><Event>` resolution needs.

```js
static config = {
  name: 'Accordion',
  components: {
    AccordionItem, // a class
    Icon: () => import('./Icon.js'), // a thunk — its own chunk
  },
};
```

- **The key supplies the name**, so a lazy child is a name the registry knows with nothing downloaded.
- A thunk is deferred rather than resolved, and becomes a lazy entry of the same registry.
- **First wins, quietly.** Several parents declaring the same lazy child is the normal case.
- A value written with `class` that does not extend `Base` is reported as `component.invalid-family-declaration`, where it is declared.

See [Autoloading](/guide/going-further/autoloading.html).

## `config.mountStrategy`

The component's default answer to _when_. Any element overrides it with `data-mount`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"367227f42554a5f27eb23a78c054bbd99a936bdce820711d0ea83a87ae8043b2","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrwAWSGTmms0QAFZNlllqskABmLYzXYMDxArBObLvABMFyupBudyQADZnq8cHhPmRvvQmGxODxfP8DjI5PQ4soDJptLw9AdDNozBZwnYHIdnK53J5vIz/HIgiF+GEbJFoqyFAkkql0plsnkqAUinBShVqrV6o1mq0Ol1LD1mH1AoNhqMJlNtiiiUTFjC1ogodtkfsJBjjtjcddblTEABGAAcpOobwpxCpWx+HkYWC5ZEwfDR8UVYAAZuwUoheMBzLxq7wwMxbeXWqRjikANxVmuWCBtaIAZTQ+JoKQwjYHLfbYEeIPdSFjOOhYBWvq91CRew8hZLKRDJ0QCJAlwjhIeCcw5I+KfIaZpGazWhzGD4dYbvCbLenMxRcwA7N7F7C/URHZ13AesxUxDZw3xSN7nWU8kwvL5rxREBM2zOxH14LsezQftBxgYdR2bRcPzBaNoyhJZ/19aN9wDEDsL7AdmCHDAd3ecEoIJKM4MmA9oHeEArBsEVgFFXhHl4ItNEsXgAHIAAErU6bpkhNGo6gaJo5Incw/llNE1XZcTKzAatpjQdh+FCYtSx5CsO2rZ8YHLOS0TkihHKw7smPwwj5KIdg4HYAAjJYPI7R4JynKhbWSJBQFiMBgoiPBKhAR5HiAA"}
import { Base } from '@studiometa/js-toolkit';

class Map extends Base {
  static config = {
    name: 'Map',
    mountStrategy: 'visible',
  };
}
```

See [Mount strategies](/guide/going-further/mount-strategies.html) and [`data-mount`](/api/html/data-mount.html).

## Merging along the prototype chain

`$config` walks the prototype chain and merges every config it finds:

| Key             | Merge rule                  |
| --------------- | --------------------------- |
| `refs`          | union                       |
| `options`       | entry by entry              |
| `components`    | entry by entry              |
| `name`          | the most derived class wins |
| `mountStrategy` | the most derived class wins |

A subclass that states a `components` key again wins for **that key only**.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4dc28c9a21b9ac78393d5c4b3ea4b7095aa7d187659b5465bb80ccaa65004afe","data":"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"}
import { Base } from '@studiometa/js-toolkit';

class AbstractControl extends Base {
  static config = {
    name: 'AbstractControl',
    refs: ['button'],
    options: { label: String },
  };
}

class NavigationControl extends AbstractControl {
  static config = {
    name: 'NavigationControl',
    refs: ['compass'], // merged: ['button', 'compass']
    options: { showCompass: Boolean }, // merged with `label`
  };
}
```

An intermediate class should declare `static config: BaseConfig`, or let TypeScript infer a literal type every subclass matches.

**The registry reads the merged config too**, before any instance exists, through `resolveConfig()`. That is how it knows the mount strategy of a pair, the family to register, and the name a class registers under.

## There is no `withExtraConfig()`

To extend a component with a different config, declare a class. To extend one you cannot edit, do it in expression position:

```js
registerComponent(
  class extends Vendor {
    static config = { name: 'CompactVendor', options: { compact: Boolean } };
  },
);
```

## `@component()`

The decorator writes `static config` and calls `registerComponent()` in one step, and the two forms merge:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"db4e2ef9b7598c6d5a14b5563522097cf0bd838dcb3ef74855708b5489ef2ef1","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8ABmbTAty6YFC4Ui0UY/AigPYKUQDhgAGF4YjuMiZHJ6HFlBJ0WBWqQ2rdbMZGEQ2G0YMjpBRQtF5MjUX44AARGBw0jMWqkIk0egyYx8HTGXhECDsKDmKw2OyQmzQhhUFxuPAAZR6vFWPjhUKi9jhYARKV4zEUvFIMBS7FaZF13l8wl4AHdvBCmrx7bxYAjIlBEltUulMtk8lQCkU4KUKtVavVGs1Wh0upYesw+oFBsMSrAeXzbHASgblUb4gVLKxxpMQNNZogAIwAVkWy1W8xDOz2HjLESNTmy73OIEu11uZCQreerxweE+U62Pw8LA4XD4/ZVsIxSJRRLNWN4ONiigJqiJJLJ/Mp1NYtPpjJNQrQrPZXML/MF8hFYolUplOVwkVLdBzVVx3BAbV7D1JUB2iJkzQtK0bTtB1SCdfV2XdT0fXsX1/WOGAgySUMkAyLJjkjAhCmKMpKhqOoGiaFp2k6bpen6XMRgLWwi1IEtQOiSs0GrWspm2BhEAANlHJYwBWNYHm7XYpLHMJy2iIciKQAAmC4rl5Sd7ibWdqDeBdiCXagVxARgsE0HA7AwPgDgPRF4jAZgM2REljhSJwGykgB2fSsg7JTNmoGZVLwLyM20k5EDC8cjLuacAGYzMwecPis8hl3oJgHK0MhMFcwld3iG1ATgAB+Xy0FIfzkDGXgAB9eBBQjA0CySkAADgG9sFM7RAou2WKPBqhAjiSlLDJudLkqeF5zNygh8u+Iq+2wzUOFgAr6365smzC+TFKQaSVN7KCDus4ckAygyJ2W6TsosvKvkKtS13+TdsIOE88TPFFDG0Xg9AOcGTCAhV7AOJx1UgrwsNdQIyBCISYhBhJSLScjwyo/JaNjeiEyY5NWLTDisy4oYRnE46Ziks7gpGy7xputTEbm95nrHRbjL00y1py95Nu+mydrskqnPK3h9plMh4hNM1kWAcxeG13h4rpXg/IUgBuLWda0NBwVjXhNYhHW7bgHBiORAA5NpLAAIzIS8muvWwTdt7XHn9x4+pZ6d1gFi6xuu6KezUtXEUS94otSpapweD6NsXI6X2Kxyypc3XvP1w2AoksPmxbKKo8i7m4uLpONhetL09005M4l7Ptt+uWC74c3LY103tYdmAnd4V2Pa9iIr3JUhg9Dxsm2CuSIqQdnY6mkAB5nxuucF1704y96xc+yXrNz1de+cvhR/HyfPYFGefbnxfWYGpsObGttN9uu+oD3inIWy11jBQ7pZKWl8QDUgwg/MgLs3aP29qSV+4ENQeAAIIQggO7co3IYJXHsDaBy8AjQiGYLrRBjoICAmQiERoih4i8AwawVgvAABSzBqSan4M1LA9gwBUIEhaG0vBpLrCqO7b0gJWAQD5P5KoNhjgCKEXAYMzMl5DS/kpGOk1bpwKOo9feqdhaICro8OscJYB4HlLYewwAURPg0vBewjwgSaEsLwAA5AAAVTOxDMyR4yMSTE0Lx/tzA+OxowBxetkReKVodLxjIZrImQF4yI9AvFtUeNwcwghXSJMdKeJQKJram2mBbfgiFESQ2tkXHy3iimkGSbwHexINYG0dlABBU8MJuKDuYEOVBAnMCQKAU8cBwR4DQAgR4jwgA=="}
import { Base, component } from '@studiometa/js-toolkit';

@component({ name: 'Slider', refs: ['next'] })
class Slider extends Base {
  static config = { name: 'Slider', options: { speed: Number } };
}
```

They merge in a class initializer, which runs after the fields and inside the class definition, so `registerComponent()` reads the finished config. A key both sides declare differently is reported as `component.config-conflict`.

See [`@component`](/api/decorators/component.html).
