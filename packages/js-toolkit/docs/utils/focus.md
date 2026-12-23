# Focus

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2a8faa6b99df03c54fa1dc450954e9d76d097ba9c469079ff9e9cac803e24ddc","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvOMxIBBMexIBRVjAC2MMGkbdEvIhHZQAOmHbqsEUmmmyYC8SrWbtlEFAgiEiEACUNDQAjMl4Ad3xmW0ioXjR8GAEvQTgKOIheUng0a0T2W1YosgA6dzRmAHMfZGQQDjAAa3d8NDQsOEQAek6AKzgAWhyIVgb84rg0QSgJTXLi2CJOwXFWOE7+ZLhilvVWAGIZEmZFEhgXLQYAXUuqCeYbJABOKjUwCvikAEYAdipy0gqMAYvkODhOMFUgTcL3YYFwiAADFQRJFSMcaOREI8AL4UdDYeEEYhkMp0YEgFgcLh8ISicSSOJorAAMU2jDO+gAEgAVACyABlIa40GkYCRtPoANIwDBBCD3KDKcVoPQGIymcyWay2NBM1kiFLuTzePDSmBYOLMIK8MCydgVKISKSwuDGRLMKRnKFoUp/SrVWr1JpUFptDrdPqDCDDUY+iZTGZA5jzMVLFZrDYGrY7fa65hYTOG663f7AgBMAA4Xlp3vgnn6AUC8HmWZt3PV4UiQCj7uiSYhK7j8Tg8IQSOQ/mSmGxODwBMJFAzhC39SldPpDMYzBYrDZeMu9W2qMafCAAOJKRLxRKFuC8ILHBrpcKRGjj3gxXj5e8wDZZOIJIy+a+tQ/pIDUdSwsGBCtO0XS9AMQwjGM8bTBAszJgsabsKs6ybNsaC7HsB75reIDFiAdwPIgADMzx1DWHyIJ8nwNoC5Ika2WbtrCnbIqifaYnR2I3N20CEju2q8MAdjyOCQoXGkK6bGknGrne2ICKQ6G8AA5AAAqhiblAhUYxvk2GrLpADc7gYUgoBklorqSHgfQgNi2JAA=="}
import { saveActiveElement, trapFocus, untrapFocus } from '@studiometa/js-toolkit/utils';
```

The three calls a modal surface needs.

[[toc]]

## Usage

`trapFocus()` takes **the keyboard event**, so it is called from a key handler rather than installing a listener of its own:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"f634edc581d19b5139eed4858bb31d2170a406d046c8359102f8f5bf82eabba9","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8ABmbTAty6YF4cGYJAAgmCSABRJaWKJoRjcRC8IgQdhQcxWGx2SHQmBwtDsRHI1FOFxuPAAJRgKMsACMyLwAO5XexXKC8VY+QGuNpwCj8iC8UjwWpS3hNXhCO6JLapdKZbJ5KgFIpwUoVaq1eqNZqtDpdFG9folNrk1hwEpC/gi+IFSysADEUJIN3JJBgVOi40mIGms0QAFYAGyLZarJAARgA7CqdnsPF7SfCYEimdSjidEPGLldSD6yPNnq8cHhPuWtj8PCwOFw+MDQeSIvzS1gAGLCuCMf2YgAS0gAsgAZHMo6JiwKozEAaRgGBZEBmUARJGiGKxOLxFnCRLQ3b7ToQVFp7hAy5gWH5zBZvDA0PYKWYHYhxzguJ8zAh/q5tEyrUKqSAZFkxyagQhTFGUlQ1HUDRNC07SdN0lqBNatr2o6zquh6J5DHhCATFM2wMIgibhjGYArGsDwprslHUKe/ZONk7xFiAlzXLc5aIAATAAHJW1BvDWxB1tQDYgE2/ytiCYKdiCRG9v26KYtiuL4ke9iqWx540q414AOIUj4ApAv2vAsjcOTipy3LzqQvC8nK9hskKspWWpIHJGk4HqlB+Swbq8EGkhxqoWaGHMH0WE2uwdoOv2LpoG67oGcR7FkSGFFIMJ0ZZLGDHxtx2zMXg2XqUZ+ZccWfF3EgADMTwvOJ1YfFJ5D1vQeCCMIvAACKcKwEApE4oaUfG6ybCVdFxogxWVWmICjWwE0ccc7wtY1pb8fckZiZgXUED13z9Y2fwtr4Q0HDIcj0HEygGJo2i8HoByGNoZiHoS9gHMZdIeF4PiDf4chBCE/BhDYkTRE9CgJEkYEoMFuShTqeoIYayEmmh5o9PFVpDCMQbkTMM3hgsC30RsTFrUD9WtftZb3IJ8YnRJ3VfH1LGMFg71kJgfAbeNKTxLDYCAm+mLAOYvBK8+zAopirSkMcKQANzmI8U0FYW1G0fTy2Myx0uy5NLOIPNvEHc1Dzc2dta9TJV1yULWgixgfAvmrkInlrBtUwmRUm0t82rSx/uHJBBZ2yW7NIIJpzO+8518+7AsWoQUBi2NE3xN7YCaXuuIh2GqfJnTkfm3gJfbQWxX28nQnp5JWc0B78m3RmZIWdOqJl9pB4ErY9j91mQ+BpeJkMrmrLslyH5ucwfJWSRYq1JK0q2D48qKmQ/loxBGpY3B+qIUaKGmuhFok4lOGpee6WZRmPoWYBM4MHl00p6nCOZUa7RzwFPX02YAwMBtjXVuh0Ngd15tJbuAsvY4DsL7BwUhvrvRMPEAAJEOXgo5Jwz2gflUOQlwznFrgxPaoFUwsUIawJu7xhJs3gU7Dqp0M6u0ujnHoec+BkPiFKSwUkYSFE1iyG0MBGAAEc2h/FljAKAAA5VWMB1ZBzoruUewNrxg14GQ3gudoC8AAFQWIAAZiIkVI9gMiaDomsVY3e4iSAiCsh+IOTifAciaPgfk3hIQ4H4OwFRfJY5Ak0JYYJPhv6oniOYcwyAxzDTUbwRkgIyBRH4DAMYjBtSX36P6b2pB4jiIAF7JSEMXHYJQrwlAAOowBZCUGEagACSJQyElDsbCBxfjuCV0ooJcM80liLTKjRBhVUPADNJEM2RrDCocMdvGFqiDM7INkowMx+cRqF0loICAqgR77lGSnYS7DaFIFmaAjwpzHA23KusgSgltl8P5kwNBPs+APRwUYYwBCiEkKnFAq5iAWqnBrlM029DHkgGYaswsgl3n3HalWXhF0fmNgOcIqBLQeiSN8bIhRSiOCRI0QHDWWsxREDYG0LRgdNa6K0pcueINPAhKsdY1QaBSXSPJdwVxFjTGCPMRAQE8TjFQLlNEMggIbg+AFV4kJjLWDMt4NK3g/49XLJoDqiEVk4BhIiewVRcgiW8C6TK7xhq/ysClOvEIdB2CtFFLKzV2qPW8DaFgKAH5VHax1QKUgATVB6ufDADkBqyVGr9evWAfIAmrFlWamA4TIkqxRHqxQWImUwGSWAVJ6TMnZNyaCApRSwp6lKeNdBlSIA1NYHU2wKRGkmRaW0jp3TelQJKAKoVjjZEjMpmGFqby7lovrumEljrUXxnRTxJOnDNlfNxdnX4zYAQ1TPCKC5Ol/oT39dEQyIoDF4HMiQWVJFbL2UcivGgQQ158nlF5fesq/Ko0CujeO0FinhSvnjaKd8iaYQGElFKJE34ehqiRCmFDJ3rHofCpa06kX7vYq8+hcDHbrE3V3PZBKjmbUlhEZcGAXAclLvOaImJ/y+w5RXCdlEWqRlmehhitMkWUZXDRsAS6W5rsdp87hPMdluxQb864FoyB8Ho2gRjYAMBQpasbGdDyZjzJAEp4TGKEziexZ3XZPcboAjUgegcYLxwQqAmgOc25lO8Co2uDcW5UR6P3LpAGXYhjWavR4W895khPhfEQN8H5wQKp/LAfN1qHMnz/WfEKWo60RWvvjGK99iYJSg8/WDBF3RqUQ3/Q2LUblAPmHO1iAWcPxy4rA0TAlCMSZdlumTjY/kYIBRISQQLfqgtYCOOzZCoXrFOGh0qrM5lrRRa85rTUBLxixZ1HFxGe5YDkz0BTUMFz5rU2xjYpxbncfubV/Ti3DNCUI8GWGsA8DjyJMALBvBHgxLCLwAA5AAAXA3FEDUUmjfd1iel7xJYTTygdvC9XrsPnne59uJf2AcPyBzfNA2FkpwFByk0EfgRDiwmkjF6b2FYQkDtF/goQZZvk+rwV7sdMTfeJykb772weKx1TgUufAKfK0h5mCBZD0Rg8F6sD1w3RFMnsQmuR338C4lgGAb73Bxfvfx0rZ5cj+fc6VpLuA0vh2OsYIr5XURvtim+2rjXSsEeHvV9zx4WvjVUcE4OZzevKcG7h4wQ3w2nNeY1y7sA+sqAPyQKAWIYAfwRDwJUEAjxHhAA==="}
import { Base } from '@studiometa/js-toolkit';
import { saveActiveElement, trapFocus, untrapFocus } from '@studiometa/js-toolkit/utils';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  open() {
    saveActiveElement();
    this.$el.removeAttribute('hidden');
  }

  close() {
    this.$el.setAttribute('hidden', '');
    untrapFocus();
  }

  onKeydown(event) {
    trapFocus(this.$el, event);
  }
}
```

With [`useKey()`](/api/services/useKey.html) the event is in the props:

```js
mounted() {
  return useKey(this.$el).subscribe(({ event, TAB, isDown }) => {
    if (TAB && isDown && event) trapFocus(this.$el, event);
  });
}
```

::: tip This is why the key listeners are not passive
`trapFocus()` calls `preventDefault()` on the event it is handed, and a passive listener cannot. See [`useKey()`](/api/services/useKey.html#the-listeners-are-neither-passive-nor-capturing).
:::

## The three

### saveActiveElement

```ts
saveActiveElement(): void
```

Remembers what had focus, so `untrapFocus()` can give it back.

### trapFocus

```ts
trapFocus(el: HTMLElement, event: KeyboardEvent): void
```

Keeps `Tab` and `Shift+Tab` inside `el`. Like tab navigation, it skips elements that are not rendered (`display: none`, `visibility: hidden`, the content of a closed `<details>`) or that are `inert`.

### untrapFocus

```ts
untrapFocus(): void
```

Releases the trap and restores focus to the saved element.

## The saved element is shared across copies

Through the shared runtime, for the same reason the scroll lock counts: **there is one focus per document**. Two independently evaluated copies of the package must not each think they own it.

## `<dialog>` already does some of this

`showModal()` gives the top layer, the backdrop, a focus trap and `Escape`. What it does **not** do is stop the page behind it from scrolling — see [`lockScroll()`](./scroll.html#lockscroll). It also does not know the other open surfaces of the page: [`onEscape()`](./escape.html) gives them one order.

Reach for these three when the surface is not a native `<dialog>`.
