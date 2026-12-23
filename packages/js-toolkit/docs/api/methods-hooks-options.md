# Options hooks

```ts
option<Name>Changed(change: OptionChange): OptionChangedReturn
```

A declared method named after an option makes that option a **live effect**. A component without the convention pays no setup cost and reads its options directly.

[[toc]]

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"094eee5fd08ec2ab17ff6865aed392c6656d3cf1598041c33edd98e4646233cd","data":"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"}
import { Base } from '@studiometa/js-toolkit';

function connect(url) {
  return { dispose() {} };
}

class Feed extends Base {
  static config = {
    name: 'Feed',
    options: { source: String },
  };

  optionSourceChanged({ value, previousValue, initial }) {
    const connection = connect(value);
    // The cleanup for *this* value.
    return () => connection.dispose();
  }
}
```

The method name is the option name in pascal case: `dragThreshold` is `optionDragThresholdChanged`.

## The payload

```ts
interface OptionChange<T = unknown> {
  name: string;
  value: T;
  previousValue: T | undefined;
  rawValue: string | null;
  previousRawValue: string | null;
  initial: boolean;
}
```

| Field              | Meaning                                               |
| ------------------ | ----------------------------------------------------- |
| `name`             | the option name                                       |
| `value`            | the parsed value now                                  |
| `previousValue`    | the parsed value before, `undefined` on the first run |
| `rawValue`         | the raw attribute string, `null` when absent          |
| `previousRawValue` | the raw string before, `null` when it was absent      |
| `initial`          | `true` on the first run of a mount cycle              |

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"0bb64e793a298a46e8f7f4681da53ad5ae44adcbbf73df3fc7b2a08cae3775b0","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8Y53ABmNx8AHksGgumAAMJXMC7GS8PRtXKQADuYDMFnCdl4kOhEXhzERhxA01miAATOcsstVkgAIzUrYzXYMDyEmEkslObLvOmXa63MhIWnPV44PCfMVbH4eQTCXgAMRgMCgTkpnIA7ABmRYMtaITbUdl7DxqjX847vVkgYWkG53JAANkl1DeMuIcuoCpALA4XD4Sv8DiksliimUBk02hR4cM2hxVhs+IOThcbjwXh8oYCQRC/DCNki0Tk9DicESbLSSAyWWOeSoBSKcFKFWqtXqjWarQ6XUsPWYfUCg2GowmU22nIAHK7DYjGSa2TsLSAM0cTjSLlcnaL7kyni9PdKPj7yPL6EwsHGyJg+FaoPFi2BgewUoheMBzLw/7wwGYIcv1aUhjhSABuX9/y0IkwHbb9oP/f84AgNpSH4GAvwAZTQMDEVhCJQLaW5bCgsBkMecjHi1GdmVOe0liXY0FzNNdOQdCJ3xSG1twNB092dMUHg9TAzwIC9vmvDxGFvLR7wwPhAOA3hQPA2iZk5JkmX4piVmNU1tg5PBlPJAUkH4x0hPuCUTzE94JK+K8ONku87EU3hYJhBCfwolC0IwrDeFw/CUkI+C8JI2pSGojSqRZHVF30pBErY4yPC8ojePeSzBIPCz1lEr1zycv1pIDOScHcvhUPQzCcLw8DwuI0jLwpOjEB02ckuXVijPXWrAuyizdxFF0TQAViK8TZTamhyqIGZgsaxEGtC5rItazNXHcEAAEFWFYCAMRESxSXYLA2iEODeFJKBeGBWwzsKcDPOBXh5vsNTEREO7eFgO5LGOZgbr+o7+BBmE3tUtoACNvrSXgMSafBjlUla0hrdrNOZdZWL03rV3SkAQvUrcctG/dxomvVpoc2apJcodVmgR91WfTKwGwgLMN5XYoEYYBeEW1g2hgCheFvQIujaOAADU2DFiXjiaThWF4R4v25YkESRBHjG4L8iAgdhNWnHHOtdJkeuNI8ifXTnubqmA+etcmkAmynrPFOnvVKz6b2uZmyD4EWxZAjG4q02ddKND37Y4sOzNteOBLG4TqUKuzisc30A5krAg56EPJdIaW0PlxWgoR3gAB9eDRWB30iM3sfiuY6QJ23+P6jipaIGXK9F5Pt09tOqeEvUmV9kq8/9WSi7uPgVehNgv1huollJKPxVOMeu5ShO8BXtXhsQMerPyk13WzmbJOc34gwBIEyFBTCCShHldYjBM0RyTFsTmFTLYew2s4Tfx3jSJk+M46dXtL3PAYDXZnwvnlamOoZ65zmv6RapBQjwXqEFZqhDIGZ1NAfRAqUEGKiIiQ92iBWKX3GlnKU9N75lSZj0QgUA+DEKWPEI6KRGDxBEVAEGzAvykgwMgMYhthYm1blmXauZeAACpVEAANXyoX4YIxg3ANHqPRpDfgvBmbcM8m0IoVjfpmPgHAVIPhagfW8PgnRMB4jmHMMgAAsgAEQAHK8AAEowGBGQKImExiMFbMUMo/QYBHSqvESwEAABe7BDojlsCkEoSiSgAHUYCwxKHtNQABJEo2jCElEEQAfWmNCfg3BSETUYrAnu5oOKCLPowtBwkWSYIZg/Aui8S5JwjqFVpMDmKp2oSAJOvSvZX2gUM9h+cKpjNIHwfug8FbD0ma9eujcwm2lbtqcUrpY6zM6p09ieBdkV32WLJZ49vY0lprfNh/t56FydMHbZgILCr1YOvTeMBt7mypNSHU3V6Q3KoV04+wLT70L6ene4epZyPEmJxWAx88T2CFgcCW9kP5wVdhrB6mhLC8AAOQAAF+ydG6MkTsNRN69jpeRcw+ZVTswrAoJQ4ZEJ+UaewUxr5uIJiFqZL8dKnx0olpzHyqkeZBVJoiKlVEvF+Uduq12AshZJwlo82WzzxZAtVmwDWWtP461JHrDGBtRXIWqboiAQiTWl3LuaquysUVsG4ORP8jxzA0SoMzZgSBQBRjgDCPAaAECPEeEAA"}
import { Base, type OptionChange } from '@studiometa/js-toolkit';

class Feed extends Base {
  static config = { name: 'Feed', options: { source: String } };

  optionSourceChanged({ value, previousValue, initial }: OptionChange<string>) {
    console.log(value, previousValue, initial);
  }
}
```

## The return value

```ts
type OptionChangedReturn = void | (() => void);
```

Return a function to release what this value acquired. The previous cleanup runs **before** an update, and every active cleanup runs on `$unmount()`.

## When it runs

- **Before `mounted()`**, on each mount cycle, with `initial: true`.
- On an attribute change, once the batch is processed.
- On a **breakpoint crossing** that changes the resolved raw value.
- Removal of the attribute applies the declared default, which is a change like any other.
- A new mount starts each effect again with `initial: true`.

## Coalescing

Several writes to one attribute in one batch give **one** change, from the first old raw value to the final DOM value. A write that ends where it started is **not** a change.

The comparison uses raw strings, so a breakpoint crossing and an attribute write are the same kind of event. A crossing to the same resolved value announces nothing, and a write to `data-option-columns:s` while the viewport is at `l` announces nothing.

## What it costs

**A `matchMedia` subscription opens only for a component that declares one of these hooks.** `$unmount()` releases it. A page that only reads options holds no listener at all.

## Not for arbitrary attributes

This hook is for **declared options**. For an attribute the framework does not read, use [`watchAttributes()`](/api/dom/watchAttributes.html), which shares the same coalescing rule and the same batch.
