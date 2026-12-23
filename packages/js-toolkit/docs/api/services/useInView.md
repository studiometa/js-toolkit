# useInView

```ts
useInView(target: Element, init?: IntersectionObserverInit): Service<InViewProps>
```

An `IntersectionObserver` as a service.

## Props

```ts
interface InViewProps {
  readonly isInView: boolean;
  readonly entry: IntersectionObserverEntry | null;
}
```

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2e3cbb622c72e3c4d145df90b3a22c9e93783fb63827a9c89e12f82c84166e19","data":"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="}
import { Base, useInView } from '@studiometa/js-toolkit';

class Reveal extends Base {
  static config = { name: 'Reveal' };

  mounted() {
    return useInView(this.$el, { threshold: 0.25 }).subscribe(({ isInView }) => {
      this.$el.classList.toggle('is-in-view', isInView);
    });
  }
}
```

## Keying

`useInView()` keys **every `IntersectionObserverInit` field**, and gives an object root a stable weak identity so two callers passing the same root element share one service.

The options are read by meaning, not by spelling: keys are sorted at every depth and the ones holding `undefined` are dropped, so `{ threshold: 0.5, rootMargin: '0px' }` and `{ rootMargin: '0px', threshold: 0.5 }` are the same service.

**Nothing groups observers across targets.**

## `{ immediate: true }` is the default here

`withInView` defaults it to `true`, because "am I in view" has a current answer and a consumer that has to wait for the first crossing to find out would be wrong on load.

## This is not a mount strategy

`useInView` and `withInView` observe a component that is **already mounted**. They do not replace `data-mount="visible"` or `data-mount="in-view"`, which decide whether the instance exists at all.

| Want                                           | Use                          |
| ---------------------------------------------- | ---------------------------- |
| the component to exist only once seen          | `data-mount="visible"`       |
| the component to come and go with the viewport | `data-mount="in-view"`       |
| a mounted component to react to crossings      | `useInView()` / `withInView` |

See [Mount strategies](/guide/going-further/mount-strategies.html).

## Mixin

```js
class Reveal extends withInView(Base, { threshold: 0.25 }) {
  intersected({ isInView }) {}
}
```
