# reportDiagnostic

```ts
reportDiagnostic(
  code: ToolkitDiagnosticCode,
  message: string,
  error: unknown,
  context?: { component?: string; target?: Element },
): CustomEvent<ToolkitDiagnosticDetail>
```

Reports an **error** on the diagnostic channel. The original caught value is required.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"25069f85dd6fab3d9c18d5987a403b058649ebc610ced19239d935c8eef74273","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvUjCwRSaACKcA5pDjiRjEdBiJeAFQgRWAa3ZLV6zQGFdFXgFt4cZir28NpdmBUOypPL6wqaQAO5gDsC8Oo5yYDBgaA5ozKTuaLwAvgD8+spu1uwidkl0aNz6NoIaEI4AoiRJADxGJuaWhRAaxYowqeysAHwAOmDscfKZMnIKBWrdmpQgUBAiCIggAEqyU7zM0jA6JDJQAsyDgjK8krxo+DC8UFaLxTH4zGAJrAB0Y2MAQRidXiiWmuwUcDu+ECghU+F4Y2AAAEOGBTIiwAAhLgwH4AEgC8kxWTGDjC+GKCP4g1YUJ8vAsUIgEV4YGYzjGnzOMFYMGcSR+hkp9Kh90e/HkjgExJ0sF4YQsCMgjLAGk+IkeaAgh1mmS4vEAKAT7MaOaCCPkAWj5JFYvAerBwpAcxIOIlYXChFKpjKhkH1vAABji4DBAz9lqkVBtkMgQGjTMt8Gg0Fg4IgAPQZgBWcEt2vaFh+GkEzzq/WYP1gRAzzCw7Azzy6PXWGZmU3mRREP2TjlYIAAugOqOqFEgAJxUPm+e5IACMADYqKl0v08O25i8W8s0bhEAAGKgiD6kZhiMgTrIUdDYPcEYgX5flPBENK8ABSAGUAPIAOX0X5/ssqzrHgAJSD4aDeGqbwQAARtmRyZPczCZFggREOwsBQkIojiJIYo6joYAnJk77MK+n4iN4WCZK+rCCPAdw6tyAiBNK4ofhRzBUTRmTfghSG8L+ECpPhUiMIBv58JKpCOKhEYjiuDCIAuAAcU6JCos6IAALMuaQZHgUk7j4e4AMxHieZ40OQiAAExXjeOB4IQJyRs+myMM49zQHwUk/FgaShowND0PoXg+H4hyYSceS8KFIr6J8GAOKYMAYBFUFRQ49GMclYAYHwAC8Qz7IVlTlRgwFrBsIClKRUIHORlHUewtG8AJiFiMJomoRIElSXwkW+Kq2rlTcgliIp1BuDGcZBaejgefQvBAvRWEfj+v6eNlvgRsOC1pByywyLFZBrQIwhiAN0KoXcp5qrJjhig8hxwBaaBwEKBgildeG3ewUIiGwfJnLJvAwGeCLOI4cEXRA/DQo88HdWgfxgAAkkjByw/DpDAkkFxqmy8A0GcqNIXAKRvQkGgwBTU1ffs1xQZ8cDPQzvDw7JWpvYtYKTWjvoHRQcb3IEYQIFQwCfhgRO0PUpCBKQWS8NjQZhWgga+myom8BtZwBYOw4gKOKkAOyWfGWk6QArAZq4qSAi2hqZCRINbx7HeedkW051C3q5D7kE+9Avm+RKkME6LhGAyzmxO+k2zO+BIA7s1O3gUfu3uyfe6evuXtegcuZsbmPtQnkgCwHBcHwG6dAsLbaLo+htGYFidq8JT2E4LhuB4I3RVHMehCykS8NEsSgkkKSGf02Txd3LalFrlXVLUDRNGgrTGJ3Tddn0AzDGMEx6rqHZbksVAgXVOwXwcMjHGQXP8BcDHXLcnFNs3mjvJ8b4GNATAkmAkJIl9ITQlhPCTEKIEyYhDHiQkytiRjFJJPb0x4BC0npBBZmE82QchgFyMAPI+QCnRsKIGutOLPRlATOUjxFT3D1qqdUogtQ6kbvsKExpmCmnNFaG0vJ7S8idC6AmboPRwC9JSbBND/T7CDEg8MkY5pIFjPGHwiYqDJlTOmLMuZ8z7w6MWNApYJA+UrNWWs9ZGzX2KHANsEJD49x7GgPsJslJpBUnOfcGdpzaTTogRcjsjKbEbivG+2iPaIAzgXGyF4HIB0wGXe87kw7O1fATUevAQhxwTspecakNIp2CencJa5Ng5ynGZSpIBElF0QGpO2qSg7lxDitZ2jB0IQCdJgPg0Tihr3KD8GekgwTxWHrwAAPvkshMAaQJCgEU3xSB7L7jnJpVOE4qnOwmeAhgdS4lLkadZZpuksimyYXgc+exohRMcSIbIbE6i8AAOTIhLGWaxOY8wFgPh8gA3P8JIpAMBTzGLwLaf5ArBRgIwD5wAPncFBWANWIM0DYMYFHPgwBoWQLcS3D5INYShl+HBZgUBLTERpCoD5DgPm/UeHS9gKh9gpm8HBQQNBdZKMNrC38PxGWQ1Qc6KFUgYWgNnmgfQHybBpAgDUXkjLCVZDReg5Y1ikCgHKIkOAA08BfRAFkLIQA="}
import { reportDiagnostic } from '@studiometa/js-toolkit';

try {
  JSON.parse('{');
} catch (error) {
  reportDiagnostic('carousel.bad-config', 'The config attribute is not valid JSON.', error, {
    component: 'Carousel',
  });
}
```

**Parameters**

- `code` — a namespaced string. Core codes come from [`DIAGNOSTICS`](./DIAGNOSTICS.html); a consumer uses its own `'<namespace>.<name>'`.
- `message` — one sentence, and it should say what to do about it.
- `error` — **required.** The original value, passed through untouched.
- `context.component` — the reporting component's name.
- `context.target` — the element to dispatch from. Defaults to `document`.

**Return value**

- the dispatched event, so a caller can read `defaultPrevented`.

## What happens

1. The event is dispatched — **always before any output** — with `{ bubbles: true, composed: true, cancelable: true }`.
2. If nothing cancelled it, `reportError(detail.error)` is called with the original value.

`preventDefault()` suppresses that call and nothing else.

## From a component

`$error(code, message, error)` is the same call with the component name filled in:

```js
this.$error('carousel.bad-config', 'The config attribute is not valid JSON.', error);
```

## When to report and when to throw

| The failure is               | Do                  |
| ---------------------------- | ------------------- |
| something you recovered from | report it           |
| the caller's to handle       | **throw or reject** |

Core follows the same rule: decorator and manifest-adapter misuse, shared-runtime incompatibility, service startup rollback, caller-owned teardown, `viewTransition()` and `swap()` all throw. A channel is for what was survived.

## See also

- [`warn()`](./warn.html) — a warning, with no error value
- [`captureDiagnostics()`](/api/test/) — reading the channel in a test
