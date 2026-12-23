# Lifecycle hooks

```ts
mounted(): MountedReturn
unmounted(): void
```

```ts
type MountedReturn = void | (() => void) | MountedReturn[] | Promise<MountedReturn>;
```

Both are meant to be overridden and neither needs a `super` call.

[[toc]]

## `mounted()`

Runs when the element is in the document and the component's mount conditions are met. It runs **after** every `option<Name>Changed()` hook of the same cycle.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"4f5adf9b868e45d7ff099381a37cf915b7a9de3c39d50f39e60f8cb7f6cb65fc","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrxqIQYMhOaazRAAVk2WWWqyQADYtjNdgwPIDmMDyEcTogAEwXK6kG53BHPV44PCfEFbH4eFgcLh8P7+BxSWSxRTKAyabS8PQHQzaMwWcJ2VlOFxuPBeHzMgJBEL8MI2SLROT0OJwRJItJIDJZY55KgFIpwUoVaq1eqNZqtDpdSw9Zh9QKDYajCZTbao+ELGFgFZrRDQ7Yo/YSJzZd74kCXa63EF4gCMZOob0pxGp1FpIEYWB5ZEwfHRmPiSrAADN2ClELxgOZeI3eGBmI7a61SMcUgBucyPUHepAADghi1hQcR1GRew85arKUjx3eAGYCfGSQ9U5gKR9M1js/QmPmtIWMHwW23eB2uwOZqi5pOlgG4cGkTsZ+BW4cDTjV7HCcSia4qcW7pruXw0oedKOqs0DFkCZDxJYEBtNEMBQIw3C1kQEDsFAEquO4IAADLsBWMD8Bggg+IQEA5BQvCOswaq1LwABGPh7p2UCwGA8S8AAshivCkD0bSkGAvDML4MDMW0WC8BWqG3F0YDmIwthSZJMxEiEEAVrwqwwJYfCrMw9ikKhIgRIZ3jNvIvAAAYACSochqFoJhjm8IAKARXhgYD8LwtjmFwAX8Ig5gNk2YWBYxKFoRhfD1pJTaNuWrRXtWLasHyUkAO7ME0tnsFqznHOUFGeQAyt0ADCEQ0PQ3C9qlaWie0ElZSkOUtG0bFwPwnYcYwjBEGwbQwHwOjGHWvCAGQEvCPC10WNo8UVgAAgqE4SqjEGqKF2UmMewtDHCJYkSSI+VXPYxUckoUmsBEKS8PlTT4LwTRwOYED5WADHncxISRK0XaRWpbXxR56GYXWq1Nh14mScgcDyYh7mJZhDFwzNc2LY8YytWl/ZeneSBJkmADsY7PkGNNTu+qIgJjND4di7yjv+65AaBO4EHu3xQbmx44HYZ6spIAo8iY8TOTArC1gAEtIAnEQAoksjrRLe4JJsuQ604GSB/qGH7y6wi44pOcZEgm9xPC8ab81S+5NczjAwYQUB8JrxlRLaPSbYUw1tDQjAAI5tGwZHsOhAByX7tmgnYBgx42sJNyepykWG8DheEEVKHgyrwABUZeOaoaDByn7BsWHMBeRXjE9N7wUGUZvB+9rd1oaQFY3D41ciF3GeTR3WlSSH9eN8Fkld3AOD8LH6FyFrAf8QAkp3dnmXXDc0E9onMFAIR0KVaBwAxY8TT4pW8PJUDmeh3bBUZpDvaox2RPl08H3PB+p9YBQDeh9Wyw9l6r1AReHwzFQHjxgPEDayABIABF468AAEowHIqJQKMAxiMBNMUMo/QFYnlIEhCAAAvdgrAhDxFsCkEoko4AlAAOowDYiUTaagt4lB7gHEo1da6hxoNwXWqIkzrBjE+Y2iAkwxjNszURM9D7fijAiNcdsNz60JhcaA7wQBWBsGKYArIlqKU0JYXgAByAAAnaTo3RkgWhqHUBoTQ7GtXMHKAECFSDqgUI9A48NUrTDQOwIKc5qx5QsbA2sdiSxkDsUtXxqVWaw2SgjVYpU5YKxaEHdRjdGB2JmJwKoHASB2IYnYmwHAaB2JWqldaYBSYsydEgUAHI4CqTwJUEAjxHhAA="}
import { Base } from '@studiometa/js-toolkit';

class Player extends Base {
  static config = { name: 'Player' };

  mounted() {
    this.$el.setAttribute('aria-live', 'polite');
  }
}
```

### It returns its cleanup

A function, an array of functions, sync or async. They run on the next `$unmount()`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"c7e7cdd9e4432a3d96f0a9ca353daee68b2c9efc603770f6fb5b5c591fe8c70f","data":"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"}
import { Base, useScroll } from '@studiometa/js-toolkit';

class Header extends Base {
  static config = { name: 'Header' };

  mounted() {
    return useScroll().subscribe(({ directionY }) => {
      this.$el.classList.toggle('is-hidden', directionY > 0);
    });
  }
}
```

If an async `mounted()` resolves **after** the unmount, the cleanup runs immediately.

## `unmounted()`

Runs at the end of `$unmount()`, after the cycle's listeners are unbound, the `mounted()` cleanups have run and the scheduled tasks are cancelled.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"82cd62aa4df0c90b1fdda4c05108738e5a898813e9b6f1e51a21950f9b354eba","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8niCwrxqIQYMhOaazRAAVk2WWWqyQADYtjNdgwPIDmMDyEcTogAEwXK6kG53BHPV44PCfEFbH4eFgcLh8P7+BxSWSxRTKAyabS8PQHQzaMwWcJ2VlOFxuPBeHzMgJBEL8MI2SLROT0OJwRJItJIDJZY55KgFIpwUoVaq1eqNZqtDpdSw9Zh9QKDYajCZTbao+ELGFgFZrRDQ7Yo/YSJzZd74kCXa63EF4gCMZOob0pxGp1FpIEYWB5ZEwfHRmPiSrAADN2ClELxgOZeI3eGBmI7a61SMcUgBucyPUHepAADghi1hQcR1GRew85arKUjx3eAGYCfGSQ9U5gKR9M1js/QmPmtIWMHwW23eB2uwOZqi5pOlgG4cGkTsZ+BW4cDTjV7HCcSia4qcW7pruXw0oedKOqs0DFkCZDxG0YCWBAyE0FAjDcLWRAQOwUASq47ggAAMuwFYwPwGCCD4hAQDkFC8I6zBqrUvAAEY+HunZQLAYDxLwABKyEiMw9irD4cS8BAFa8AABgAJMhqHoVhckUOYzAVncvASfJKnRDAmHcHJvgwCxbTaIxLFQLwpA9G0pBgCIkCrF2tbMLp5mkC4ADuYC6VcaDmJxrARGkukQLwnlwDg/Dkew/C8MMlFcbJqjtFgvDsCInGFGQvC+Z2+UBVwgWyksFlYOYckGRhal2Q5TlwIxkT0JF5VXg5WVNLwyEuPA2ogGCqJJkmADsY7PkGfqhh+yloYZBHYu8o7/uuQGgTuBB7t8UG5seOB2GerKSAKPImPECkwKwtYABLSAAsiRACiSyOtEt7gkm6znP6gZIH+c2oiA12sIuOKTnGRIJvcTwvGm21UvuND7YwMGEFAfBvTAH3NPZqEkAAgoUnbsW0NCMAAjm0bAJUZAByX7tmgnYBthvC4fhhFSh4Mq8DjeNMT0mO8AAVGLckE5mJOs+w5OUyZEuNYT8CdWJcsKz4vlNPgnWxZR9O2RePgVpolidTduNRM05jmMgj0ACIM0JMAUfZYD8DAYyMCaxRlP0N0nqQ8SoQAXuwrBCPEtgpCUkpwCUADqMDsSURNqAAkiUgs2yU0vE6T8sUzA3BfaN6zQk+AOIEma3A3gBcwLLZMlxD7xQwBsNIEmy6PJMsbQO8IBWDYYrAKyvCPLwZthLwADkAACdqdN0yQWjUdQNE08+9mA5hygCCGkOqChKJP9YBVeyRoIloSVtWfJ1s2zMLyWZDz1Pe8Nn1KGLfVfBL5NkCjlK6N14hNxbsXSm88ZicCqBwEg89uB70bI8PsTgYLMCQKADkcAuhgDwJUEAjxHhAA==="}
import { Base } from '@studiometa/js-toolkit';

class Player extends Base {
  static config = { name: 'Player' };

  unmounted() {
    this.$el.removeAttribute('aria-live');
  }
}
```

It stays available for the cases the returned cleanup does not fit. When both exist, the returned cleanup runs first.

## What triggers each

| Cause                                       | Calls                                         |
| ------------------------------------------- | --------------------------------------------- |
| the element enters the document             | `mounted()`                                   |
| a mount strategy's condition becomes true   | `mounted()`                                   |
| the element leaves the document             | `unmounted()`                                 |
| the component token leaves `data-component` | `unmounted()`, then the instance is dropped   |
| a breakpoint withdraws the declaration      | `unmounted()`, then the instance is dropped   |
| a reversible strategy's condition ends      | `unmounted()`                                 |
| the node is **moved**                       | `unmounted()` then `mounted()`, same identity |

**Unmounting a parent does not unmount its children.**

## What is not a lifecycle hook

- **`updated()` does not exist.** For an option that chooses a resource, use [`option<Name>Changed()`](/api/methods-hooks-options.html). For an attribute the framework does not read, use [`watchAttributes()`](/api/dom/watchAttributes.html).
- **There is no permanent state.** A component never declares that its work is over. "Once per element" is a plain field — see [Lifecycle](/guide/introduction/lifecycle-hooks.html#do-this-once-per-element).
- **A service mixin never occupies either hook.** It overrides `$mount()`/`$unmount()`, so a class that writes its own `mounted()` without `super.mounted()` still subscribes.

## Failures

A hook that throws is reported once as `component.lifecycle-failed` and the cycle continues. It does not stop the other instances in the same batch.
