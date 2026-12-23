# useKey

```ts
useKey(target?: Document | Element | Window): Service<KeyProps>
```

The keyboard as a service, one instance per target, defaulting to the document.

## Props

```ts
interface KeyProps {
  readonly event: KeyboardEvent | null;
  readonly triggered: number;
  readonly isDown: boolean;
  readonly isUp: boolean;
  // plus one boolean per named key
  readonly ENTER: boolean;
  readonly SPACE: boolean;
  readonly TAB: boolean;
  readonly ESC: boolean;
  readonly LEFT: boolean;
  readonly UP: boolean;
  readonly RIGHT: boolean;
  readonly DOWN: boolean;
}
```

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"80cad821b6c7252a115d1a888d1131f61d38dc0d5dd9c58540cbcb2d15037ef9","data":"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"}
import { Base, useKey } from '@studiometa/js-toolkit';

class Dialog extends Base {
  static config = { name: 'Dialog' };

  mounted() {
    return useKey().subscribe(({ ESC, isDown }) => {
      if (ESC && isDown) this.$el.removeAttribute('data-option-open');
    });
  }
}
```

A region rather than the document:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b8590c3f281df475a444ac4c4ac00466186621247358ce2dfbe0900594688db7","data":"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"}
import { Base, useKey } from '@studiometa/js-toolkit';

class Menu extends Base {
  static config = { name: 'Menu' };

  mounted() {
    return useKey(this.$el).subscribe(({ DOWN, isDown }) => {
      if (DOWN && isDown) this.focusNext();
    });
  }

  focusNext() {}
}
```

**An element target is what removes the `hasFocus` bookkeeping** a document-only service forces on a consumer.

## The eight names

The eight names of v3 are kept, resolved from `KeyboardEvent.key` rather than from the deprecated `keyCode`:

| Name    | `event.key`  |
| ------- | ------------ |
| `ENTER` | `Enter`      |
| `SPACE` | `' '`        |
| `TAB`   | `Tab`        |
| `ESC`   | `Escape`     |
| `LEFT`  | `ArrowLeft`  |
| `UP`    | `ArrowUp`    |
| `RIGHT` | `ArrowRight` |
| `DOWN`  | `ArrowDown`  |

The constant that maps them is **module-internal**: the names reach a consumer as props, so nothing is left to compare against. The flags are a mapped type over that constant, so the props cannot drift from it.

::: tip Why they are an exception
Props are flat and nothing derivable is a field — and each of these compares `event.key` against a named value, so nothing about them is unavailable from `event`. They are kept for call-site parity with v3, where `keyed({ ESC })` is how components read the keyboard.
:::

## `triggered` counts repeats of _one_ key

A keydown whose key matches the previous event's **while that key is still down** increments it. A different key, or any keyup, sets it back to `1`.

v3 incremented on any two consecutive keydowns, so holding `A` and then pressing `B` reported `2`.

## The listeners are neither passive nor capturing

- **Not passive**, because `trapFocus()` and every keyboard shortcut call `preventDefault()` on the event the subscriber is handed, and a passive listener cannot.
- **No capture**, unlike the pointer service, because a descendant that handles its own keys and stops the propagation is **respected** rather than overheard.

## Mixin

```js
class Dialog extends withKey(Base) {
  keyed({ ESC, isDown }) {}
}
```

`withKey` takes the document default too, as `withScroll` and `withResize` do for their own page-wide source. A region is `withKey(Base, { target: (instance) => instance.$refs.wrapper })`.
