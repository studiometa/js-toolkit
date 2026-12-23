# until

```ts
until<T>(service: Service<T>, predicate: (props: T) => boolean): Promise<T>
```

A one-shot wait on a service.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"89d0c06de35e9e5597c41ee3bc72154de777623882cb5ba68e13551940ddc877","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvYeNYAeACoA+RnDJF2ImIl4BldZpiKlFXllIwom5jR2NzELHB0K+AXiW8ARhAisYzGDcOgAKpBAAtuxqxgA6YOwRWBCkaNJgspQgUBAiCIggAOrM7Gn8KbwigqQWGbwVQmjVMLxqpBpaZuFOvGj4Nq020fwYvMxdltY0AHTx8Qr4LXCCXnAipOxY4pK80bwW/lyW3jDlFvvwfoLbYNO8APJeAFYwYl2OcGPnIo7sx16vZiCNStAxaT4iQIXYEtPowCLTLJoZgAc3yyGQIA4YAA1ll8Gg0E5EAB6ElPOAAWjQvlYONK0zgTSskRgyOmsCIJOYWHYJLaHXgJJk7FY0wJEVYIAAutKqEzmKkkABOKj+MAovpIACsVGRpBRbLwIqlavYYFwiAADFQRP1SMwxGQVQBfCjobCWgjEZ16ugMAosDhcPhCUQ3aRqXTrPysRj6w1oAD8Omj4VYrAUisTwT0YKMadjYQ+SniiWSqUjMELGayOTyeAAqiDJEsYxnQe1DGYyL1s2y7gARU5A1hoT403qLXgAd3NORniL1qPRmOxeKoBKJzjJFOptPpaEZzIkETZzA5MC5PL5AsMcGFUfbYolUtl8v1AYAjAA2NUwDUtUQVVqH7AMQBhGtTSxc1LRtEA7UVR0aHIRBfzdD0cDwQgSHIP16DwMMxAkKRmH4FCoMYXNiyiGIwEECIAVIJQsgVJVEAAdl1LEAM1fAkC/L9lwNI0CjIijnyybFLQAJlte1kOdNDtQw6hPWwn08Oof08B+MAmXeYk9GfYsnFYz8VRA9U+J1YTEzwBwzLNC0kAAZnkpCnVQgAOVTMCwgocN9bSCMDNhOB4dJZDkKDTLgFQ7y0VN8xikzujgUwiAgdgoBMCYrEhWxeHsdLUzSj53E8Hw/ACIJQnCWiC3KpxSwSJIUjSE061yfIihKMoKiqGoALSBprmaTtBUMid+jSOAhjgEYxnyqYYFmMB5mnZZVnWTYIz2A4AjUKATjOFoLDgK4bjuR4XjeRzPkVFofl5f5ARhSb70qKELA+uEESRFckAxGDcXxQliV3KkaT8Q9j0EFkz3ZTluV5fl8wfE1xTQSUZTlEA2O/L93J4wD+MQbiE1EiCMlFKTYLcjyHS8pAZJkvz1MCzSkR0sLg0iyDn3jMCU2M9NMzA3N9C7LRUvFuLWvLDqqyg7qGwKZsWlbVpn0+zocFIPsRKPXhh34Udx16CApxaOcwAXJdQLRYG13NDcCAhndyWhg8GSZBHT3PS9rzRxKhUF8Xsdx98CYstCvys3igJAqnwIj2N6ZcxAScQ5mUNZ3z3TUgLvVwnnQpAewkKRsg+GiKDzRRHRqsOMA1d6wpFjhQ24SNxNdk+CJiEb0xzREVgA41Xgh7PDIGNMOAh4gPodfF0xAhOuAwB5UFCWxFFHcJgTXO46ygMEuzqfr59G8zy0c4UlnEAAFmfjmS6CrSaArquHRr0g65wAbhqZutJartzwJ3Nkiwe7TlTgPaew8NSj1EBPKwU8Z4jXnq0JeK81hrzGPbVo28sC7zQPvQ+ccvzamfv+MmAkhKgWNnga+4tb7OXvkzRSqEfyuXfl6T+5dwJ6QMg9Mq8t0rmUVN+DiHE6E2QppfcCD075IFoQhR++dgL8I0mXfC4ESqODIJgPgsV0rTAwDoeijFgpHzQt5EmZ9yaMNTngDAqiX5cKftQl0+MfiwBYe1SswAoqilMOnDsLoBANV4AAcgAAL+0Rueb2+5YalFiQAbjmNvOAGBRACGEMRHY4kyCUT4MAeIvBKiSFEelXgbgxgzn6qEuMES4zcFMIwEJrDYyN14C6SqvAACEvSMyN24NkqQFwmikCkA9CxUyXRZCRswJAoB/QATgCRPA44QAuhdEAA=="}
import { until, useScroll } from '@studiometa/js-toolkit';

async function afterScroll() {
  const props = await until(useScroll(), ({ isScrolling }) => !isScrolling);
  return props.y;
}
```

**Parameters**

- `service` — a `Service<T>`, and nothing else.
- `predicate` — called with each update.

**Return value**

- a promise resolving with **a copy of the props** on the first update that matches.

## The contract

- It **releases the subscription before it resolves**, so an awaiting caller never holds a source open.
- It resolves with a copy, because the props object belongs to its service and is only valid for the duration of the call that received it.
- **It resolves on the current props when they already match**, through the service's `hasProps()` — so `await until(useScroll(), ({ isScrolling }) => !isScrolling)` on a still page returns immediately rather than waiting for a scroll that never comes.

## When to reach for it

When the code reads as a step in a sequence rather than a reaction:

```js
await until(useScroll(), ({ isScrolling }) => !isScrolling);
this.measure();
```

For a reaction, subscribe. For an ongoing condition, subscribe and act on each delivery.
