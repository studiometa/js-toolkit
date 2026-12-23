# Strings

```js twoslash
// @twoslash-cache: {"v":1,"hash":"5cb4c5a6a1c2f4bf1d9ff1d57a45888d282f7660a849e7c33f235d2f44d443e6","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhoBzALYxWAYS4xEvALIxxEADzIRpdmADmCrTt0BdCr0N6AfAB0w7cVgilR/CVNlxcVKBH4JEINJCJM68zOZo2nq8aBC8AAaukjJy8QB0lNTMuv7IyCAcYADWmfhoaFhwiAD01QBWcAC0sRCsRexoaSIArlDsEJJozGmwRNXdaOyscNUWOWll4qwAxElSrp4gxqYgIszOSACcVKwwemj4R1RDpLowDAFrKZsnOriIAAxU/Pj7zPw0ciIQ4AXwo6Gw7wIxDImRo9CYbE4PAEQhEvCKMAARswsR55EoVOpNJEjAZSXpTBEorobHYHE5RJicXi5JkfH48EEwCFROE5jE4vFmbjGhsYPEzBcYOZfjheBAAGZhBJQZhDRrxMLlbRYiYwDLXbK5fKFEpUMoVKq1BrNCCtdqdHp9Ab3YajcaTaazCnzRYrEVY8VbHZ7A6IABMXwKZ10FyuWVu9zwgfxmUK72jPz+ANhkY+YIhODwhBCcLoDxALA4XD4gmEoiwXFczwJylUGjm5JpVLmdPsjlCTbgLbT3l8/kCwTIfOpRkFCQACs22Pj0nDjUg8gUdOaCOVKjV6k0Wm0Ol00L1+oN3TAxhMpjM5nAFmglsthy3g9sqGGHgBmABGE5Y3jRBAOjG47krT9VzZV4wEzb5flIf5ASQICQR2QRYDwAdGV4YAxGSfEzFTOQzFg1teBBXhFVIAZeAAcgAAWda83WPO0HQ6T1HyYgBuTIbyQUAKzOOB+jAPAGhAEEQSAA==="}
import { camelCase, kebabCase, pascalCase } from '@studiometa/js-toolkit/utils';
```

[[toc]]

## Case

```js twoslash
// @twoslash-cache: {"v":1,"hash":"b2ed2b047dd8e61e99d1d0b84f45b6a4f265ec8542e84900aace0ec0da5459c1","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjCGDhoBzALYxWAYS4xEvALIxxEADzIRpdmADmCrTt0BdCr0N6AfAB0w7cVgilR/CVNlxcVKBH4JEINJCJM68zOZo2nq8aBC8AAaukjJy8QB0lNTMuv7IyCAcYADWmfhoaFhwiAD01QBWcAC0sRCsRexoaSIArlDsEJJozGmwRNXdaOyscNUWOWll4qwAxElSrp4gxqYgIszOSACcVKwwemj4R1RDpLowDAFrKZsnOriIAAxU/Pj7zPw0ciIQ4AXwo6Gw7wIxDImRo9CYbE4PAEQhEvCKMAARswsR55EoVOpNJEjAZSXpTBEorobHYHE5RJicXi5JkfH48EEwCFROE5jE4vFmbjGhsYPEzBcYOZfjheBAAGZhBJQZhDRrxMLlbRYiYwDLXbK5fKFEpUMoVKq1BrNCCtdqdHp9Ab3YajcaTaazCnzRYrEVY8VbHZ7A6IABMXwKZ10FyuWVu9zwgfxmUK72jPz+ANhkY+YIhODwhBCcLoDxALA4XD4gmEoiwXFczwJylUGjm5JpVLmdPsjlCTbgLbT3l8/kCwTIfOpRkFCQACs22Pj0nDjUg8gUdOaCOVKjV6k0Wm0Ol00L1+oN3TAxhMpjM5nAFmglsthy3g9sqGGHgBmABGE5Y3jRBAOjG47krT9VzZV4wEzb5flIf5ASQIDC2oSESxhchrgrREaxRWDW0YLs5z0bhuyMWwB0ZXhSLHEAOUnbleRVAVYiXFdW3XI0ci3U1d1KA9rWPO0HXPZ1rzdEY709R8fRpF9/Q/Xjv1DG4HgADgjEDzkucDIP2aC8CY+Cd0QpB9JAbNUNzIEC3BbDiwCUtYQIhEAmrZE6zcMiKLmajKN0OiGVCJ5mNYrlp1CflfQXRIArXQ0skElBhOKUSrSPW1T0dC8r1dIZ5PvL0n19VS3xWJ5NN/bSkEAoCDLjIzjkTMzHhSyyMww5Cc3Qz4sMwNzoTLLzK182sMWxXF8XI30aKo5awvpQcmTm1kXhYidYp5GdOMS7jhS2sVUilfAZTgOUZSVFV4jVDUtXVUk9RoNKhgy7czRyw8bRPe0zydS8XRvMrFO9Z9X3fQN6t2RrwIAdg605DITKDkwCVNereJAABYBocoaCx2QRYDwejQmAMRknxMwcc8MwLM8XgQV4RVSAGXgAHIAAEZJK5gJIKjpIbgHmAG5bFsFmYEYHmoFQ3RmnwUh4EIVgoB57hJd4WpeYAEWVgAVNWNdabXbCiuQFaV7JVfVm7LZ1vWDcV03zedrWedsRn5Y97IzadzXtd1/Xql5+2VYuEOXcyG8kFACszjgfowDwBoQBBEEgA=="}
import { camelCase, kebabCase, pascalCase } from '@studiometa/js-toolkit/utils';

pascalCase('drag-threshold'); // 'DragThreshold'
camelCase('drag-threshold'); // 'dragThreshold'
kebabCase('dragThreshold'); // 'drag-threshold'
```

These are the functions the framework itself uses: `kebabCase` turns `dragThreshold` into `data-option-drag-threshold`, and `pascalCase` turns an option name into `optionDragThresholdChanged`.

::: tip Four of them are memoised
`pascalCase`, `camelCase`, `kebabCase` and `snakeCase` are `memo`-wrapped, because the framework converts the **same** names on every option read and every handler resolution. `lowerCase`, `upperCase` and `capitalize` are not — they are single-pass and there is nothing to cache.
:::

### lowerCase

```ts
lowerCase(string: string): string
```

### upperCase

```ts
upperCase(string: string): string
```

### capitalize

```ts
capitalize(string: string): string
```

### pascalCase

```ts
pascalCase(string: string): string
```

`'foo bar'` → `'FooBar'`. Memoised.

### camelCase

```ts
camelCase(string: string): string
```

`'foo bar'` → `'fooBar'`. Memoised.

### kebabCase

```ts
kebabCase(string: string): string
```

`'fooBar'` → `'foo-bar'`. Memoised.

### snakeCase

```ts
snakeCase(string: string): string
```

`'fooBar'` → `'foo_bar'`. Memoised.

## Leading and trailing characters

```js twoslash
// @twoslash-cache: {"v":1,"hash":"2cfeded9e0b4794de8f19f8b00eb4c9f56c903f8ad925f94dfedf9a10a7c1bac","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAO7s0+ADIxmUdmADmAYXzNSzMWTiM4aUmvWJeJsxoq8ROvQdJxL189zenzAHTDsAWywIUjQZOUVlVQ1tXX0aF0oQKAgRBEQQAEEoKF55GF51dhIpBzjnODyIPPwCk10wiH5eZitvW15JERgAOiS0ZnV05GQQDjAAayT8NDQsVwB6BYArOABaNAgIVgm5HpNBVQgAmAGe2CIFwXFWOAX3DTgemYDWAGJZeVYo8zKnBIQAF1AVR6qEkABGCFUb4aeRIABM0OounUpzwn0iKnMsX+hiS41wiGRf3iZERAF8KOhsESCMRyVQaPQmGxODwBMIxBIpJiINcACp6djjLSOMkuABKMBEghcxRgxnaFjaNnUdlJFS8as8qt8/iCITCfMFwtFuIlcGlsvlJCSKTSeGlAQZNQKRRK9nFFQEpGObt4MDAuSaLT1HS4nX4NCkkfyGF4pBgOGYaD6TMGw1G4ymVBmc0WK3Wm22uzTByOJzOFyuNzuDyGzzQrw+EX5szNv29AKTNrgCpAwNBA3BiAAzAA2GFB9Tw8cAFgzpDRDAyJrQQuYIpx3cM1rl/btMLURIRVE1CUp1OotLwhBI5CZdFXIBYHC4fExSmxMV3LiVarauYGp/q44bqLqDZ+IEwShOE8jftEYrlAC9qpOkWQ5AGHpBl6KGGFUAZgo0zStA2dhdL0/SZkgIxjGouYELM8yIEsqwbFsOx7BWEhVsw5wwJc1wivWypPC87yYt8P7qBe+JDiAxGQhCZ5jDOc5IkuK4YhEiE7vhiTHmARIAKznn+SAAAxUjSOB3gyj7UM+rLvhyX4/L+BlGA2QEdHJLi+RBgXQYacHuTJFoVGhjoZNkuT5IUCqlKBhEJcRUZhuRnSiFRGZDLR2YMdMzGFuxJZceWaCHLxpz8TWwm3PcYlNi2UkebJoGDiCikjquEITsisKzvgiLIiO2lrrp7WRahRlElOID+VZNk3nZGT3oyTkshkb7sp+bamlu5qgfutqKj54EgV5gWQcqIWwcaB0bp2nl4lKMoHgOVAOhhzquglOHJV5vr+glQYhqRl0tJUTQxtDboJkmKZptR+UoIVkzFQWrFFhxpbcVVla1QJQl1k1aric2klPaYR1dl5vafXaClKYgCIIgAnNOcIjQuWnopN8jtpu26vZap2Hrgc1IAA7OZBnLd1IjQHSMFGrwwB+Lw8FYkhM2GBQWs68LL3IW9VofWdhtgBSIMBLwADkAACPHHLVuPlWWtYiQ7ADcfh+OFeugYwDsAEa6A7dgO/wWwO9wvu8EsjuxxAEekA7gdTRFIcx1s6dRynccJ0nCxF2nke8IAKAQtKwSYqAm+RJlnQuHaLZvi5bkuh1gqb4EsCyFw7g8l8nDu9/IDtJHxSCgM+Qb9pIeCrCAFIUkAA"}
import {
  withLeadingCharacters,
  withoutTrailingCharactersRecursive,
} from '@studiometa/js-toolkit/utils';

withLeadingCharacters('bar', 'foo'); // 'foobar'
withLeadingCharacters('foobar', 'foo'); // 'foobar' — already there
withoutTrailingCharactersRecursive('path///', '/'); // 'path'
```

The **recursive** pair exists because a URL joined from parts collects separators, and removing one is not the same as removing them all.

### withLeadingCharacters

```ts
withLeadingCharacters(string: string, characters: string): string
```

Adds them if absent.

### withoutLeadingCharacters

```ts
withoutLeadingCharacters(string: string, characters: string): string
```

Removes them once.

### withoutLeadingCharactersRecursive

```ts
withoutLeadingCharactersRecursive(string: string, characters: string): string
```

Removes them as long as they are there.

### withTrailingCharacters

```ts
withTrailingCharacters(string: string, characters: string): string
```

Adds them if absent.

### withoutTrailingCharacters

```ts
withoutTrailingCharacters(string: string, characters: string): string
```

Removes them once.

### withoutTrailingCharactersRecursive

```ts
withoutTrailingCharactersRecursive(string: string, characters: string): string
```

Removes them as long as they are there.

## Slashes

The four named cases, for the one separator every path uses. Each is the matching `*Characters` function with `'/'` filled in, which is what makes a call site readable at a glance.

```js twoslash
// @twoslash-cache: {"v":1,"hash":"def8ca01c654cc5e29e1917ae50a7abe00987e78498509ef7724ed3d42c81d38","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAO7s0+ADIxmUdmADmAZVZd8jOGlJr1iXgaMbup88YA6YdgFssEUmhlzFy1Ru27KIFAQIgiIIACCUFC8zLys3sZmOnD4vGgQMWaGxhS8kiIwAHQBaMzqocjIIBxgANYB+GhoWHCIAPRtAFZwALTpEKy1coUGgqoQjjClhbBEbYLirHBtNhpwhY2OrADEsvLxKsZwyfggALpnVAbMbkgAjHdU8Rry9wBsVKWk6lN4e16HXwnAI1XCIR4gET4G7MMRkJAAJgAvhR0NgwQRiPDPnQGGEWBwuHwhKJxJIPPIIAslICtCd9NkNNZGeorFkLOp7E4XG4KYRqQkgf4qEEQngAEowRxYtL4GBxQXqJK6ASkCaZVbqXL5IolMoVKo1epURrNVodbp9CADIZoEZoMYSSbTWbzRbLTXrTY7f5UtAHHzlYEXK5fPEAZghz3Ur3BAE5PjcfniQL6BbS/CkQWowQiqFCYXDyIhkajqOi8IQSOQcfQmGxODwBMIxBIpGm0AAVUjMdg1Om6Bkc5kctmarnOVzuDvd3v9zOnEXBUIgSXSkiy+WGOeJY4q/hqxwalna0S6xPlJCVapqY0EJotdpdXr9QbDUbjZ3MGYwOYLPseiyXpoFsuyeH6259kcwaXCA1y3IgACsAAsTwwC8pwlgADIm3y/GEM49lBQpZk8OZIOG+bQj2RaIiiaI4JWWI1tQuL1oSTYkq25L/LOxEDikQ7GCOxhjiyE48tOnh8fOwJLmKYSRNEsSQf2yopGkGSxJqp4FMUF4GjedQNA+5rPlaNrvg6n5TN+rr/ksKxARsIE+p4qnQf4IZwWGSAAOwABxoRh9x+bhyZ/NJRGycKRlgqhkLUbCNDFqWDEYlW2KsXW+INkSfI0oGC5CUy7KiSJGgSVOBWKguASiiuSmZAGu4nJpx4crp57UPqV6GreJlmk+lqvra9qOhMtk/n+7pORywGgf8LVrDBoY3HidzhmF1ToTGmF3B8PV4Sm/yFcYdVkWAYLbQWNEpUgWH0eWjFhJlLE0DlIAEo2fAdmdJF6JqFWssDVW8n9tVyYEy4SlKMryPKy1KnuGkHuq2knnkZ76T1l4oP1xkmqZw0vtab52h+TpTfZs2ei5i3gQsSMo6c3nwRtfmHdGsZ3AmR0RQRjNoP9AmLnFSBBYlhb3Ygj1lpgL2YtWJRsblHG/VFO4AyVJhlZYoMOJO4Oa/xF3QwpERRJkHkaOpqTpB1ORY3pep49eRqDY+Fqk5ZFPWVTLq/m6AFzUc9NufINtBl5sHs4idyS9z+3bV8AupibMWkeLiB87dyXwrLT0KxlzEq59335YRWuizrwNiRyYNSZSCwyedUMNbD65bnKaTRa1+6Ho7GhdTjpRuwTd6ml75mjVZE1ftNweOXT3pgc3TR9ytMdrQhCJvDhO0hdh4X4en6+twD2ZXfcB957RhewSI0AYty1XAPYvA1RmJwUB/fJ+iLBcv8pD/xbpvUWwDP68XAUA+wSJVTqgAOQAAFKaTVKDPMmtol5wEQQAbnsPYU6kNByIOYAAIz9Ig7geDeAdF4IgtoFCqFEKFoA+kjDmELGobQ+hZDKHcNYfIC+NdOECLQDwuhbQGFMPEW0RBQj+RdhgRw2Rfp5E0KkTIrhEiAhfiQKAXE6E4BtjwN0EASIkRAA==="}
import {
  withLeadingSlash,
  withoutLeadingSlash,
  withoutTrailingSlash,
  withTrailingSlash,
} from '@studiometa/js-toolkit/utils';

withLeadingSlash('about'); // '/about'
withoutLeadingSlash('/about'); // 'about'
withTrailingSlash('/about'); // '/about/'
withoutTrailingSlash('/about/'); // '/about'
```

### withLeadingSlash

```ts
withLeadingSlash(string: string): string
```

### withoutLeadingSlash

```ts
withoutLeadingSlash(string: string): string
```

### withTrailingSlash

```ts
withTrailingSlash(string: string): string
```

### withoutTrailingSlash

```ts
withoutTrailingSlash(string: string): string
```
