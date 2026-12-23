# Type guards

```js twoslash
// @twoslash-cache: {"v":1,"hash":"ac88e268a6557d9104a05a72a0778b9d7d045b8ecb62a0354205547c6d006af9","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvdnAAiMfuzAwoAHgAqAPkZE2gmIl7reAH17DYi5VG6HdrfdLhGAOmHYBbLBFJon8qxVKECgIEQREEAB1fBg0WNJeZl57RxkksAx4pQBzXgAjQT8AAwsFJRVigDpgtGYciORkEA4wAGtg/DQ0LDhEAHp+gCs4AFo0CAhWNvY0Krg0QSgJDzjmKtgifqL2Vjh+mSquj1YAYhlLCqgQAF0bqgXmXyQATipWGDAc+NeqOtIcnE8DIAldgq1cIgAAxUET4J7MMRkV4AXwo6GwkIIxGRfzoDEiLA4XD4QlE4kkTgAcoIPPkyDo9AZzO1IAB3MC2FJMpy8MC0+mkNyeby+akC3EhMIRaKxeJkJLchwwXnJfl0sgUXjFKnMKnFXh0EQOWBQGp/eqNZqtDpULo9PqDEbjSbTWbzRbLCCrOobGBbHZ7A5wI5oE7nODqwW3e4gR7PRAAJhhLU+33wSAAHBaAUDIjIaRryO8KkgU3CEUjyEmoWiMTg8IQSMXqPimGxODwBMIxBIpDIAPL5IYwMSM5WGYRtdmcuw89IAJVHPjUC1IuS1U5nmmFXh8fkHw9HDCooXCeBicQSitSKvSySwrGYSl4ECPYkMzCkT1IzAwWuSYpZGYGhigA3hZAHABZPloBVL8oG1flWFYYo3CeeCUMNWhjSWFQqjcNx1FiXg6jydJSBgZhEPiUgIEEHJ8G1IcRzEKosDoiZMBwMDeDgCAMlfd8/DZWYmMgXgOIgLjMXQsA4DZMhnCUBYqMQiB+FI/A6NEr5X2/XgPBkOBcm1CYAGU0HXL5qlqS0kCaFolFtAhul6AZhjGCYphmOYFiWFY1j9ANxCDQ5jjOGQ31Yhg7gef4CQAZhTD4vh+RBs2oJ5AQJEBDxi8FS2hWF4V/KskGSutqExRscRbGh6HbYkuzJXtKRkSzrJycd9EnVkIA5Llb15Ndcl3UUDzgTrcmCM8ZUveVEmSYb7z4qzcnNLKGgc61nM6NzHU8l0fPdfyvR9dZNm2UL9nCsNIrgUavhjeKngJAAWFK03SzL/hy4EpvW56S2UMsSsrGhq0+lFYxEODgT3MVgH8cprC1AsJVIdG4BY49semvSUQEOiPF4AByAABM7ArqI7vLdNBrt2OAyYAbmCC6kFAfFPhMyQ8BGEAURRIA=="}
import { isDefined, isNumber, isObject, isString } from '@studiometa/js-toolkit/utils';
```

Each one narrows the type.

[[toc]]

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"72723df3b8516208f04e145a646e3dd12af84b134366c17c68c444223860828f","data":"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"}
import { isDefined, isObject, isString } from '@studiometa/js-toolkit/utils';

function label(value: unknown): string {
  if (isString(value)) return value; // string
  if (isObject(value)) return JSON.stringify(value); // Record<string, unknown>
  return '';
}

function first<T>(items: (T | undefined)[]): T[] {
  return items.filter(isDefined); // T[]
}
```

`isDefined` as a `filter` predicate is the case that earns the export: it is the one narrowing TypeScript will not do from a truthiness check.

## The guards

### isNull

```ts
isNull(value: unknown): value is null
```

### isDefined

```ts
isDefined<T>(value: T | undefined): value is T
```

Narrows `T | undefined` to `T`. Passing it by reference to `filter` is what it is for.

### isString

```ts
isString(value: unknown): value is string
```

### isNumber

```ts
isNumber(value: unknown): value is number
```

**It rejects `NaN`**, because a `NaN` that passes a number check is a bug that surfaces three functions later.

### isBoolean

```ts
isBoolean(value: unknown): value is boolean
```

### isFunction

```ts
isFunction(value: unknown): value is (...args: unknown[]) => unknown
```

### isObject

```ts
isObject(value: unknown): value is Record<string, unknown>
```

## What is not here

| Not shipped     | Write                               |
| --------------- | ----------------------------------- |
| `isArray`       | `Array.isArray(value)`              |
| `isEmpty`       | the check the caller actually means |
| `isEmptyString` | `value === ''`                      |
| `isDev`         | your bundler's own flag             |

A guard earns its place by narrowing something the platform does not, or by being a predicate you pass by reference.
