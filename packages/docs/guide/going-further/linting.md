# Linting

The [`@studiometa/eslint-plugin-js-toolkit`](https://www.npmjs.com/package/@studiometa/eslint-plugin-js-toolkit) package provides an Oxlint/ESLint plugin that enforces best practices when writing components with js-toolkit.

## Installation

```bash
npm install --save-dev @studiometa/eslint-plugin-js-toolkit@3
```

## Configuration

### Oxlint

Add the plugin to your `.oxlintrc.json`:

```json
{
  "jsPlugins": [
    {
      "name": "js-toolkit",
      "specifier": "@studiometa/eslint-plugin-js-toolkit"
    }
  ],
  "rules": {
    "js-toolkit/require-config": "error",
    "js-toolkit/require-config-name-pascal-case": "error",
    "js-toolkit/refs-camel-case": "error",
    "js-toolkit/refs-plural-multiple": "error",
    "js-toolkit/refs-no-bracket-access": "error",
    "js-toolkit/require-refs-declared-in-config": "error",
    "js-toolkit/options-camel-case": "error",
    "js-toolkit/require-options-declared-in-config": "error",
    "js-toolkit/async-lifecycle-methods": "error",
    "js-toolkit/on-handler-naming": "error",
    "js-toolkit/on-global-handler-prefix": "warn",
    "js-toolkit/emits-kebab-case": "error",
    "js-toolkit/emits-multi-word": "error",
    "js-toolkit/require-emit-declared-in-config": "error",
    "js-toolkit/components-pascal-case": "error",
    "js-toolkit/require-children-declared-in-config": "error",
    "js-toolkit/no-deprecated-properties": "warn",
    "js-toolkit/no-dispatch-event": "warn",
    "js-toolkit/no-shadow-dom": "error",
    "js-toolkit/no-create-app": "warn",
    "js-toolkit/no-event-listener-methods": "error",
    "js-toolkit/no-deep-utils-import": "error",
    "js-toolkit/no-redundant-with-mount-when-in-view": "warn",
    "js-toolkit/no-manual-intersection-observer": "warn",
    "js-toolkit/no-manual-mutation-observer": "warn",
    "js-toolkit/prefer-ref-over-query-selector": "warn",
    "js-toolkit/prefer-destructured-lookups": "warn",
    "js-toolkit/no-dollar-prefix": "error",
    "js-toolkit/require-destroyed-cleanup": "warn"
  }
}
```

### ESLint

Add the recommended config to your `eslint.config.js` (ESLint v9 flat config):

```js
import { jsToolkit } from '@studiometa/eslint-plugin-js-toolkit';

export default [
  jsToolkit.configs.recommended,
  // ...your other config
];
```

To customise individual rule severities, add an override entry after the recommended config:

```js
import { jsToolkit } from '@studiometa/eslint-plugin-js-toolkit';

export default [
  jsToolkit.configs.recommended,
  {
    rules: {
      'js-toolkit/no-create-app': 'error',
    },
  },
];
```

## Rules

### Class structure

#### `js-toolkit/require-config`

**Recommended:** error

Requires a `static config` property with a `name` on every class extending `Base`.

#### `js-toolkit/require-config-name-pascal-case`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires `config.name` to be PascalCase.

### Refs

#### `js-toolkit/refs-camel-case`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires ref names in `config.refs` to be camelCase. Supports the `[]` multiple-ref suffix.

#### `js-toolkit/refs-plural-multiple`

**Recommended:** error

Requires refs using the `[]` multiple-ref suffix to be pluralized (e.g. `links[]` not `link[]`).

#### `js-toolkit/refs-no-bracket-access`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Disallows bracket access with a `[]` suffix on `this.$refs` (e.g. `this.$refs['items[]']`). Rewrites to dot notation camelCase.

#### `js-toolkit/require-refs-declared-in-config`

**Recommended:** error

Requires all `this.$refs.<name>` accesses to be declared in `static config.refs`.

#### `js-toolkit/prefer-ref-over-query-selector`

**Recommended:** warn

Warns when `this.$el.querySelector()` or `this.$el.querySelectorAll()` is used inside a `Base` subclass. Declare a ref in `static config` and use `this.$refs` instead.

### Options

#### `js-toolkit/options-camel-case`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires option keys in `config.options` to be camelCase.

#### `js-toolkit/require-options-declared-in-config`

**Recommended:** error

Requires all `this.$options.<name>` accesses to be declared in `static config.options`.

### Emits

#### `js-toolkit/emits-kebab-case`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires emit names in `config.emits` to be kebab-case (e.g. `content-change`).

#### `js-toolkit/emits-multi-word`

**Recommended:** error

Requires emit names in `config.emits` to be multi-word to avoid collisions with native DOM events (e.g. `item-click` not `click`).

#### `js-toolkit/require-emit-declared-in-config`

**Recommended:** error

Requires all `this.$emit('name')` calls to use event names declared in `static config.emits`.

### Components

#### `js-toolkit/components-pascal-case`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires component keys in `config.components` to be PascalCase.

#### `js-toolkit/require-children-declared-in-config`

**Recommended:** error

Requires all `this.$children.<Name>` accesses to be declared in `static config.components`.

### Lifecycle methods

#### `js-toolkit/async-lifecycle-methods`

**Recommended:** error &nbsp;·&nbsp; **Fixable** 🔧

Requires lifecycle methods (`mounted`, `destroyed`, `updated`, `terminated`, `ticked`, `scrolled`, `resized`, `moved`, `loaded`, `keyed`) to be declared `async`.

### Event handlers

#### `js-toolkit/on-handler-naming`

**Recommended:** error

Requires event handler methods to follow the `onXxxYyy` camelCase convention.

#### `js-toolkit/on-global-handler-prefix`

**Recommended:** warn

Requires handlers for window-only events (e.g. `resize`) to use the `onWindow` or `onDocument` prefix.

### Forbidden patterns

#### `js-toolkit/no-deprecated-properties`

**Recommended:** warn

Disallows deprecated properties (`$parent`, `$root`, `$children`). Use `$closest()` or `$query()` instead.

#### `js-toolkit/no-dispatch-event`

**Recommended:** warn

Disallows `dispatchEvent()` inside `Base` subclasses. Use `this.$emit()` instead.

#### `js-toolkit/no-shadow-dom`

**Recommended:** error

Disallows `attachShadow()` inside `Base` subclasses. js-toolkit uses Light DOM only.

#### `js-toolkit/no-create-app`

**Recommended:** warn

Disallows `createApp()` (deprecated). Use `registerComponent()` instead.

#### `js-toolkit/no-event-listener-methods`

**Recommended:** error

Disallows `addEventListener()` and `removeEventListener()` inside `Base` subclasses. Define `on*` methods instead — js-toolkit handles binding and cleanup automatically.

#### `js-toolkit/no-deep-utils-import`

**Recommended:** error

Disallows imports reaching into the package layout under `@studiometa/js-toolkit/utils/`. Use the public per-symbol subpath `@studiometa/js-toolkit/utils/<name>` for a single util, or the `@studiometa/js-toolkit/utils` barrel for several.

```js
// ❌ Bad — reaches into the package layout.
import damp from '@studiometa/js-toolkit/utils/math/damp.js';

// ✅ Good
import { damp } from '@studiometa/js-toolkit/utils/damp';
import { damp, lerp } from '@studiometa/js-toolkit/utils';
```

The rule has no autofix: the subpath key is the exported symbol name, which does not always match the module path (`utils/history.js` exports `push`, published as `utils/historyPush`), so a mechanical rewrite could produce a subpath that does not exist.

#### `js-toolkit/no-internal-barrel-import`

**Recommended:** not enabled

Disallows relative imports of an internal barrel (`./utils/index.js`, `../Base/index.js`). Import the module declaring the symbol instead, so a consumer served by a CDN only downloads what it uses.

```js
// ❌ Bad
import { Base } from '../Base/index.js';

// ✅ Good
import { Base } from '../Base/Base.js';
```

This rule targets libraries published as unbundled ES modules. It is not part of the recommended config — enable it explicitly when it fits your package.

#### `js-toolkit/no-redundant-with-mount-when-in-view`

**Recommended:** warn

Disallows wrapping `withMountWhenInView` inside `withScrolledInView` — the latter already includes the former internally.

#### `js-toolkit/no-manual-intersection-observer`

**Recommended:** warn

Disallows `new IntersectionObserver()` inside `Base` subclasses. Use `withIntersectionObserver` or `withMountWhenInView` decorators instead.

#### `js-toolkit/no-manual-mutation-observer`

**Recommended:** warn

Disallows `new MutationObserver()` inside `Base` subclasses. Use the `withMutation` decorator instead.

### Best practices

#### `js-toolkit/prefer-destructured-lookups`

**Recommended:** warn

Warns when `this.$refs`, `this.$options` or `this.$children` members are accessed more than once in the same method body. Destructure them into local variables at the top of the method to avoid repeated lookups.

```js
// ❌ Bad
async mounted() {
  this.$refs.input.focus();
  this.$refs.input.value = '';
}

// ✅ Good
async mounted() {
  const { input } = this.$refs;
  input.focus();
  input.value = '';
}
```

#### `js-toolkit/no-dollar-prefix`

**Recommended:** error

Disallows user-defined instance methods and properties prefixed with `$` in `Base` subclasses. The `$` prefix is reserved for members that js-toolkit provides (`$el`, `$refs`, `$emit`, `$options`, etc.).

```js
// ❌ Bad
class Foo extends Base {
  $helper() {}
}

// ✅ Good
class Foo extends Base {
  helper() {}
}
```

#### `js-toolkit/require-destroyed-cleanup`

**Recommended:** warn

Requires a `destroyed()` lifecycle method in `Base` subclasses that call `setTimeout`, `setInterval` or `requestAnimationFrame`. Failing to clean up timers when a component is destroyed can cause memory leaks and hard-to-debug bugs.

```js
// ❌ Bad
class Foo extends Base {
  async mounted() {
    this._timer = setTimeout(() => {}, 1000);
  }
}

// ✅ Good
class Foo extends Base {
  async mounted() {
    this._timer = setTimeout(() => {}, 1000);
  }

  async destroyed() {
    clearTimeout(this._timer);
  }
}
```
