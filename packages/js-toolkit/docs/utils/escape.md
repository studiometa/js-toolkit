# Escape

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2e4654cf2e6c26e5438ad06d70b9c4410784af5dc7db3cf89691efbb37c16a3f","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvSQFE4I5jkYjWEODES9GfALwA+XkQjsoFXuzgBBMexIB+Tdt77eAIwgRWMZmG6PdBkYmADpg7AC2WBCkaNJgcgo4lCBQECIIiCAAwqrqvMy8cIKk/MwiMLwA7uxo+LwJijBm7FJoxVLVtbwwJKQY0rVk0jhSRSVlMAB0oaGWvOEwYILDizBQAqQQ4eZgcCYVBVCcqgDm8967vGiVEIXFpeVwV/jMse5dKmoVkqENOGY+daSCpYUjwJ7hQRwWKfPKSVj9QZxCotDaSNCTeplOpjB4VBSsVhwUK1CxVfCLcyxCAjOAAbnyvFB4N4sPgzwqrC41LAFVqr3MTzK4hIALAQLACJJLx5TXJrx6QxqTxEWyivLAsQs0zAoQAKhTeABrGD9MloZgmjo1OoAA2ZJE1ABEYKVBKw0NpbWZKvh2CI6mw4LdoTSnkjXJtKupSGjwqFYS0zgVwtA2LxbQAeI5sCAnPS26Sxgr2mnEMg6YIgZiCNAQKuFyQcwrMBZMsFwOCYubMzuhX1fXiwN0ewX5Vhg5hQfoOxY0dZk9gnSBg0yFW4FfjsGCsdb82IvcVeYnxeSNKnqVj8Y0wGBYJ41TEAdQpUkgd3G5THwtscqRis1McvH4WJc15HV9UNMEvC4FEH1gSIIBoTUzGDRlcQmeZmH6AlWCpOJWVyA5xXyE5mFRH4ljAVNhAxDM2S9IcIHZSBYmg7w8iRDDyk0ApuL5GVCgtDAnhpRZQmhbCH1aQ1olgUhJmSC0TgyZBkBALBmFIVtkjZXgckHLj7gmRSAF0KHUzTtPCZILGsEUKhfGBBljIzP3xHwrktASKhNDAzEnCVumxdtwR1F0RzQcMN1YSopLMiyQDBNpSF2ZI9W85t+OkWtpGvJE5LIBL1LoVssC8ZJbSqgArE9VV2Nidw4iodDiP4YEYJwXAWJZJgY7huDpUIAHpht4QAyAi5GhSB9P0A0VWNVQWJ4t1IaFQnY2DtCGsAqttEBzPUjgwCNZJ8DQNB70QUbaoAWjrTwjUfaFBCOLZnOYSZYCIYba3YIlhvgRIpnO8JWAAYmBM8klM8yQEkmIkAATioLwwBOWokAADioC1SBOZy8FkaHcFRlpcEQAAGKgAy04UyGRgBfOHVVgPAIiiGJeGANqSd4Rm414AByAABF63oWC1hruh7WCetBfvEIkhbpZJJeYJBQDoZC9kkPBapARnGaAA=="}
import { onEscape } from '@studiometa/js-toolkit/utils';
```

One press of `Escape` closes one surface: the last one that was opened.

[[toc]]

## Usage

Call `onEscape()` when the surface opens, and the function it returns when the surface closes or unmounts:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"52714fb5177f977a8547aec45ac2b098e80d33a66890f5e63912dc0d4fba022b","data":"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"}
import { Base } from '@studiometa/js-toolkit';
import { onEscape } from '@studiometa/js-toolkit/utils';

class Panel extends Base {
  static config = { name: 'Panel' };

  /** @type {(() => void) | null} */
  release = null;

  open() {
    this.release ??= onEscape(() => this.close());
    this.$el.removeAttribute('hidden');
  }

  close() {
    this.release?.();
    this.release = null;
    this.$el.setAttribute('hidden', '');
  }

  unmounted() {
    this.close();
  }
}
```

## onEscape

```ts
onEscape(close: () => void, isActive?: () => boolean): () => void
```

- **`close`** closes the surface. It does not release it: call the returned function too.
- **`isActive`** tells if the surface can take the key. It is read on each press, and defaults to always. A surface that is not active is skipped, and the one behind it takes the key.
- **It returns** the release. It is idempotent, so a surface calls it on close and again on unmount.

### The order is the opening order

A press closes the last surface registered that is active, and only that one. The position in the DOM has no effect. A menu that is already open inside a dialog before that dialog opens is therefore behind the dialog, and closes after it.

### A handler that uses the key must keep it

The listener is on the document, in the bubble phase, so a handler in the page receives the key first. When this handler calls `preventDefault()`, no surface closes. A field that clears itself on `Escape` does this. So does a `keydown` handler that opens a surface with `Escape`: without `preventDefault()`, the same press reaches `onEscape()` and closes the new surface.

The key that ends an IME composition is ignored too.

### The browser does not close a second surface

When a surface takes the key, `onEscape()` calls `preventDefault()`. For the same press, the browser then does not cancel a modal `<dialog>` and does not close a `popover="auto"`. When no surface is active, the event is left alone and the browser acts as usual.

A held key closes one surface. While a surface is registered, the repeats of the key are cancelled and close nothing.

### Errors and changes during a close

- When `close()` throws, the browser reports the error. The press is used, and the surface stays in the order until it is released.
- `close()` can release any surface. It can also open another one, which waits for the next press.

### One order for all copies

**The order is shared across evaluated copies of the package**, like the [focus](./focus.html) and [scroll lock](./scroll.html#lockscroll) states: there is one `Escape` key per document. All copies use one listener, which is present only while a surface is registered.

::: tip Keep the `cancel` event of a modal `<dialog>`
Some close requests do not send a key, for example the back gesture on Android. A modal `<dialog>` still needs its `cancel` listener for these.
:::

## See also

- [`trapFocus()`](./focus.html#trapfocus): keep `Tab` inside a surface
- [`lockScroll()`](./scroll.html#lockscroll): stop the page behind a surface from scrolling
- [`useKey()`](/api/services/useKey.html): the keyboard as a service
