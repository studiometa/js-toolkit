# @studiometa/eslint-plugin-js-toolkit

[![NPM Version](https://img.shields.io/npm/v/@studiometa/eslint-plugin-js-toolkit.svg?style=flat&colorB=3e63dd&colorA=414853)](https://www.npmjs.com/package/@studiometa/eslint-plugin-js-toolkit/)
[![Downloads](https://img.shields.io/npm/dm/@studiometa/eslint-plugin-js-toolkit?style=flat&colorB=3e63dd&colorA=414853)](https://www.npmjs.com/package/@studiometa/eslint-plugin-js-toolkit/)
[![Size](https://img.shields.io/bundlephobia/minzip/@studiometa/eslint-plugin-js-toolkit?style=flat&colorB=3e63dd&colorA=414853&label=size)](https://bundlephobia.com/package/@studiometa/js-toolkit)
[![Dependency Status](https://img.shields.io/librariesio/release/npm/eslint-plugin-js-toolkit?style=flat&colorB=3e63dd&colorA=414853)](https://david-dm.org/studiometa/js-toolkit)
![Codecov](https://img.shields.io/codecov/c/github/studiometa/js-toolkit?style=flat&colorB=3e63dd&colorA=414853)

Oxlint/ESLint plugin enforcing best practices for [@studiometa/js-toolkit](https://js-toolkit.studiometa.dev).

## Installation

```bash
npm install --save-dev @studiometa/eslint-plugin-js-toolkit
```

## Agent skills

The package ships the `studiometa-eslint-plugin-js-toolkit` [agent skill](https://agentskills.io). The skill teaches coding agents how to use the package, and it matches the installed version. Link the skills of your dependencies into your project with the [`skills` CLI](https://github.com/vercel-labs/skills):

```bash
npx skills experimental_sync
```

The command links each skill from `node_modules` into the agent folders (`.agents/skills/`, `.claude/skills/`…). When you update the package, the linked skill updates too.

## Configuration

### Oxlint

Add the plugin to your `.oxlintrc.json`:

```json
{
  "jsPlugins": [{ "name": "js-toolkit", "specifier": "@studiometa/eslint-plugin-js-toolkit" }],
  "rules": {
    "js-toolkit/require-config": "error",
    "js-toolkit/require-config-name-pascal-case": "error",
    "js-toolkit/refs-camel-case": "error",
    "js-toolkit/refs-plural-multiple": "error",
    "js-toolkit/options-camel-case": "error",
    "js-toolkit/async-lifecycle-methods": "error",
    "js-toolkit/on-handler-naming": "error",
    "js-toolkit/on-global-handler-prefix": "warn",
    "js-toolkit/no-deprecated-properties": "warn",
    "js-toolkit/no-dispatch-event": "warn",
    "js-toolkit/no-shadow-dom": "error",
    "js-toolkit/no-create-app": "warn",
    "js-toolkit/no-event-listener-methods": "error",
    "js-toolkit/no-deep-utils-import": "error",
    "js-toolkit/refs-no-bracket-access": "error",
    "js-toolkit/no-redundant-with-mount-when-in-view": "warn",
    "js-toolkit/prefer-ref-over-query-selector": "warn",
    "js-toolkit/require-refs-declared-in-config": "error",
    "js-toolkit/no-manual-intersection-observer": "warn",
    "js-toolkit/no-manual-mutation-observer": "warn",
    "js-toolkit/emits-kebab-case": "error",
    "js-toolkit/emits-multi-word": "error",
    "js-toolkit/components-pascal-case": "error",
    "js-toolkit/require-emit-declared-in-config": "error",
    "js-toolkit/require-children-declared-in-config": "error",
    "js-toolkit/require-options-declared-in-config": "error",
    "js-toolkit/prefer-destructured-lookups": "warn",
    "js-toolkit/no-dollar-prefix": "error",
    "js-toolkit/require-destroyed-cleanup": "warn"
  }
}
```

### v4

v4 is not v3 with a bigger version number, so it has its own rule set. `configs.v4` replaces `configs.recommended` rather than extending it: the rules policing something v4 removed — `config.emits`, `$children`, the v3 decorator names — are absent, and `async-lifecycle-methods` is absent because a v4 frame hook returns the function which writes rather than a promise.

```js
import { jsToolkit } from '@studiometa/eslint-plugin-js-toolkit';

export default [jsToolkit.configs.v4];
```

The same set in `.oxlintrc.json`:

```json
{
  "jsPlugins": [{ "name": "js-toolkit", "specifier": "@studiometa/eslint-plugin-js-toolkit" }],
  "rules": {
    "js-toolkit/no-write-in-read-phase": "error",
    "js-toolkit/no-options-assignment": "error",
    "js-toolkit/prefer-instance-scheduler": "warn",
    "js-toolkit/option-default-factory": "error",
    "js-toolkit/no-conflicting-negated-option": "error",
    "js-toolkit/no-destroy-lifecycle": "error",
    "js-toolkit/no-deprecated-properties": ["error", { "version": "v4" }],
    "js-toolkit/no-removed-imports": "error",
    "js-toolkit/emit-single-payload": "error",
    "js-toolkit/no-dispatch-event": "warn",
    "js-toolkit/no-shadow-dom": "error",
    "js-toolkit/no-event-listener-methods": "error",
    "js-toolkit/no-manual-mutation-observer": "warn",
    "js-toolkit/refs-no-bracket-access": "error",
    "js-toolkit/prefer-ref-over-query-selector": "warn"
  }
}
```

#### Migrate from v3

The v4 set also helps to move a v3 codebase. Enable it in place of the v3 set, commit your work, then apply the fixes:

```bash
npx eslint --fix .
# or
npx oxlint --fix .
```

These fixes give the v4 name of the same thing:

| v3                                                                                            | v4                              |
| --------------------------------------------------------------------------------------------- | ------------------------------- |
| `destroyed()`, `super.destroyed()`, and `this.destroyed()` in the class that defines the hook | `unmounted()`                   |
| `$destroy()`                                                                                  | `$unmount()`                    |
| `this.$services.enable('ticked');`                                                            | `this.$services.ticked.start()` |
| `this.$services.disable('ticked');`, except in code that `mounted()` runs                     | `this.$services.ticked.stop()`  |
| `this.$update();` as a statement of its own, in a class without `updated()`                   | removed                         |
| an option `default` which is an object or array of literals                                   | a factory                       |

The service names are those of v4, so `loaded` is not fixed. `$services.ticked` only exists on a class which extends `withRaf(…)`, and the same goes for the other services: the fix does not add the mixin.

Some reports carry a suggestion instead, because the result can differ. ESLint shows suggestions in the editor and `--fix` never applies them. Oxlint applies all of them with `npx oxlint --fix-suggestions .`: review the diff.

| v3                                | Suggestion           | What differs                                                                                           |
| --------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------ |
| `this.$terminate()`               | `this.$unmount()`    | The component can mount again, for example when its element moves. Keep a field to run something once. |
| `terminated()`                    | `unmounted()`        | The hook runs on each unmount.                                                                         |
| `this.$children.Foo`              | `this.$query('Foo')` | Only mounted components are returned, and never a promise.                                             |
| `this.$log(…)`                    | `console.log(…)`     | `$log()` was silent without the `log` option, and printed the id of the component.                     |
| `await this.$update();`           | removed              | The code after it no longer waits. The same suggestion covers a class which defines `updated()`.       |
| any other object or array default | a factory            | Its expressions run once per instance.                                                                 |

The other reports have no fix: `$parent`, `$root`, `updated()`, `config.emits`, the imports of `no-removed-imports`, the payloads of `emit-single-payload`, writes to `$options`. The linter does not see templates, handler signatures, service props, or `$services` and `$children` read from another object than `this`. Follow [the migration guide](https://js-toolkit.studiometa.dev/guide/migration/v3-to-v4.html) for these.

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
      'js-toolkit/no-create-app': 'error', // override the default 'warn'
    },
  },
];
```

## Rules

### Class structure

| Rule                                         | Description                                                                                      | Recommended | Fixable |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------- | ------- |
| `js-toolkit/require-config`                  | Requires a `static config` property with a `name` on every class extending `Base`.               | error       |         |
| `js-toolkit/require-config-name-pascal-case` | Requires `config.name` to be PascalCase.                                                         | error       | 🔧      |
| `js-toolkit/refs-camel-case`                 | Requires ref names in `config.refs` to be camelCase. Supports the `[]` multiple-ref suffix.      | error       | 🔧      |
| `js-toolkit/refs-plural-multiple`            | Requires refs using the `[]` multiple-ref suffix to be pluralized (e.g. `links[]` not `link[]`). | error       |         |
| `js-toolkit/options-camel-case`              | Requires option keys in `config.options` to be camelCase.                                        | error       | 🔧      |

### Lifecycle methods

| Rule                                 | Description                                                                                                                                                       | Recommended | Fixable |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/async-lifecycle-methods` | Requires lifecycle methods (`mounted`, `destroyed`, `updated`, `terminated`, `ticked`, `scrolled`, `resized`, `moved`, `loaded`, `keyed`) to be declared `async`. | error       | 🔧      |

### Event handlers

| Rule                                  | Description                                                                                            | Recommended | Fixable |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------- | ------- |
| `js-toolkit/on-handler-naming`        | Requires event handler methods to follow the `onXxxYyy` camelCase convention.                          | error       |         |
| `js-toolkit/on-global-handler-prefix` | Requires handlers for window-only events (e.g. `resize`) to use the `onWindow` or `onDocument` prefix. | warn        |         |

### Forbidden patterns

| Rule                                              | Description                                                                                                                                                                                    | Recommended | Fixable |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/no-deprecated-properties`             | Disallows deprecated properties (`$parent`, `$root`, `$children`). Use `$closest()` or `$query()` instead. With `{ "version": "v4" }`, reports the members v4 removed instead — see below.     | warn        |         |
| `js-toolkit/no-dispatch-event`                    | Disallows `dispatchEvent()` inside `Base` subclasses. Use `this.$emit()` instead.                                                                                                              | warn        |         |
| `js-toolkit/no-shadow-dom`                        | Disallows `attachShadow()` inside `Base` subclasses. The framework uses Light DOM only.                                                                                                        | error       |         |
| `js-toolkit/no-create-app`                        | Disallows `createApp()` (deprecated). Use `registerComponent()` instead.                                                                                                                       | warn        |         |
| `js-toolkit/no-event-listener-methods`            | Disallows `addEventListener()` and `removeEventListener()` inside `Base` subclasses. Define `on*` methods instead — the framework handles binding and cleanup automatically.                   | error       |         |
| `js-toolkit/no-deep-utils-import`                 | Disallows imports reaching into the package layout under `@studiometa/js-toolkit/utils/`. Use the per-symbol subpath `@studiometa/js-toolkit/utils/<name>`, or the `utils` barrel for several. | error       |         |
| `js-toolkit/no-internal-barrel-import`            | Disallows relative imports of an internal barrel (`./utils/index.js`). Import the module declaring the symbol instead. For libraries published as unbundled ES modules.                        | off         |         |
| `js-toolkit/no-redundant-with-mount-when-in-view` | Disallows wrapping `withMountWhenInView` inside `withScrolledInView` — the latter already includes the former internally.                                                                      | warn        |         |
| `js-toolkit/no-manual-intersection-observer`      | Disallows `new IntersectionObserver()` inside `Base` subclasses. Use `withIntersectionObserver` or `withMountWhenInView` decorators instead.                                                   | warn        |         |
| `js-toolkit/no-manual-mutation-observer`          | Disallows `new MutationObserver()` inside `Base` subclasses. Use the `withMutation` decorator instead.                                                                                         | warn        |         |

### Emits

| Rule                                         | Description                                                                                                                        | Recommended | Fixable |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/emits-kebab-case`                | Requires emit names in `config.emits` to be kebab-case (e.g. `content-change`).                                                    | error       | 🔧      |
| `js-toolkit/emits-multi-word`                | Requires emit names in `config.emits` to be multi-word to avoid collisions with native DOM events (e.g. `item-click` not `click`). | error       |         |
| `js-toolkit/require-emit-declared-in-config` | Requires all `this.$emit('name')` calls to use event names declared in `static config.emits`.                                      | error       |         |

### Components

| Rule                                             | Description                                                                                 | Recommended | Fixable |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/components-pascal-case`              | Requires component keys in `config.components` to be PascalCase.                            | error       | 🔧      |
| `js-toolkit/require-children-declared-in-config` | Requires all `this.$children.<Name>` accesses to be declared in `static config.components`. | error       |         |
| `js-toolkit/require-options-declared-in-config`  | Requires all `this.$options.<name>` accesses to be declared in `static config.options`.     | error       |         |

### Refs

| Rule                                         | Description                                                                                                                                                             | Recommended | Fixable |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/refs-no-bracket-access`          | Disallows bracket access with a `[]` suffix on `this.$refs` (e.g. `this.$refs['items[]']`). Rewrites to dot notation camelCase.                                         | error       | 🔧      |
| `js-toolkit/prefer-ref-over-query-selector`  | Warns when `this.$el.querySelector()` or `this.$el.querySelectorAll()` is used inside a `Base` subclass. Declare a ref in `static config` and use `this.$refs` instead. | warn        |         |
| `js-toolkit/require-refs-declared-in-config` | Requires all `this.$refs.<name>` accesses to be declared in `static config.refs`.                                                                                       | error       |         |

### Best practices

| Rule                                     | Description                                                                                                                                                      | Recommended | Fixable |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| `js-toolkit/prefer-destructured-lookups` | Warns when `this.$refs`, `this.$options` or `this.$children` members are accessed more than once in the same method. Destructure into a local variable instead.  | warn        |         |
| `js-toolkit/no-dollar-prefix`            | Disallows user-defined instance methods and properties prefixed with `$` in `Base` subclasses. The `$` prefix is reserved for framework-provided members.        | error       |         |
| `js-toolkit/require-destroyed-cleanup`   | Requires a `destroyed()` method in `Base` subclasses that call `setTimeout`, `setInterval` or `requestAnimationFrame`, to clear timers and prevent memory leaks. | warn        |         |

### v4

These rules describe v4 only, and ship in `configs.v4` rather than in `configs.recommended`.

🔧 is fixed by `--fix`, 💡 carries a suggestion. See [Migrate from v3](#migrate-from-v3).

| Rule                                       | Description                                                                                                                                                                                             | v4    | Fixable |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------- |
| `js-toolkit/no-write-in-read-phase`        | Disallows a DOM write in a read-phase callback — a frame hook, a subscriber of a read-phase service, or a `$read()` task. Return a render function, or write from `$write()`.                           | error |         |
| `js-toolkit/no-options-assignment`         | Disallows writing to `this.$options`. Every option is a getter with no setter, so the assignment throws at runtime; this moves the failure to CI.                                                       | error |         |
| `js-toolkit/prefer-instance-scheduler`     | Warns on `defaultScheduler.read()` / `.write()` inside a component. `this.$read()` and `this.$write()` tie the task to the instance, so destroying it cancels the task.                                 | warn  |         |
| `js-toolkit/option-default-factory`        | Disallows a literal object or array as an option `default` — every instance would share it. Core warns at runtime, but only once a component mounts.                                                    | error | 🔧 💡   |
| `js-toolkit/no-conflicting-negated-option` | Disallows declaring both a boolean option `x` and an option named `noX`, which would make `data-option-no-x` mean two things. Core deliberately does not check this on every mount.                     | error |         |
| `js-toolkit/no-deprecated-properties`      | With `{ "version": "v4" }`: reports `$parent`, `$root`, `$children`, `$update`, `$log`, `$terminate`, `$services.enable()`/`.disable()`, `updated()`, `terminated()`, `config.emits`.                   | error | 🔧 💡   |
| `js-toolkit/no-destroy-lifecycle`          | Renames `$destroy()` to `$unmount()` and the `destroyed()` hook to `unmounted()` — the v4 names. See below.                                                                                             | error | 🔧      |
| `js-toolkit/no-removed-imports`            | Disallows importing `createApp`, `withExtraConfig`, `withGroup`, `withMountOnMediaQuery`, `withMountWhen*`, `importWhen*`, `importOnInteraction` or `importOnMediaQuery` from `@studiometa/js-toolkit`. | error |         |
| `js-toolkit/emit-single-payload`           | Requires at most one payload in `this.$emit(event, payload)`, and an object. A payload which is not a literal is not checked, since its type is not known.                                              | error |         |

#### `no-destroy-lifecycle`

v4 has no destroyed state. `$mount()` and `$unmount()` are one boolean with two values, and the method that used to be called `$destroy()` documented itself as the reversible inverse of `$mount()`. `$mount()`/`$unmount()` and `mounted()`/`unmounted()` are symmetric pairs where `$mount()`/`$destroy()` was not. Vue 3 made the same rename to `beforeDestroy`/`destroyed`.

The rename is not an entry in `no-deprecated-properties`, for three reasons. That rule only flags a member expression whose object is `this`, deliberately, so that `someLibrary.$parent` is not noise — but most `$destroy()` calls are `instance.$destroy()`, so folding the rename in would miss the common case, and lifting the guard for one entry would lift it for all of them. A rename is also always fixable, while most entries of that rule are not: `$parent` → `$closest()` is not a safe textual rewrite. And the two rules say different things — `no-deprecated-properties` reports v3 names v4 dropped, whereas `$destroy` is v4's own name, renamed while v4 is unreleased.

The two halves are asymmetric, because the two names are.

`$destroy` is flagged on **any** receiver — `this.$destroy()`, `instance.$destroy()`, `super.$destroy()` — and on a `$destroy()` method definition, which is what a service mixin overriding the framework's teardown writes. The `$` prefix is the toolkit's own namespace, and the rule ships in `configs.v4` only; that opt-in is the guard against rewriting an unrelated library's API.

`destroyed` has no prefix to lean on — `emitter.destroyed`, `record.destroyed` and a plain `destroyed` boolean are ordinary code — so that half is narrowed to the places where it can only be the hook, inside a class that reads as a v4 component: a non-static `destroyed()` method definition, a `super.destroyed()` call, and `this.destroyed` when the same class defines the hook. A bare `foo.destroyed()` is left alone.

A class which declares both names, to support both versions, is reported and not fixed: the rename would declare the same member twice.

Computed access (`instance['$destroy']()`) is not flagged: it is rare, and the fixer would have to guess the quote style of a string it did not write.

#### `no-write-in-read-phase`

`useRaf()`, `useScroll()` and `useScrollProgress()` fan their subscribers out inside `defaultScheduler.read()`, so that every measurement of a frame precedes every write of that frame. A callback which measures **and** writes defeats the split: the write forces layout for every component still measuring. The contract is that a callback _returns_ the function which mutates.

A read-phase context is a `ticked()`, `scrolled()` or `scrolledInView()` method, a `subscribe()` callback of one of those services or of a `smoothTo()` value, or a `$read()` / `defaultScheduler.read()` task. A DOM write is an assignment to `style.*`, `textContent`, `innerHTML`, `className`, `scrollTop`, `scrollLeft` or `value`, or a call to `setProperty`, `setAttribute` and friends, `classList.*`, `append`/`prepend`/`remove`/`replaceChildren`/`insertAdjacentHTML`, `scrollTo`/`scrollIntoView` or `animate`. The receiver has to reach the DOM from `this.$el`, `this.$refs.*`, `document`, `window` or a local initialised from one of those, which is what makes a rule with no type information accurate enough to turn on.

Two mechanisms remove the false positives. The armed state clears at **any** nested function boundary, which is why a returned render function and a `$write()` callback are correct by construction. And a `this.<name>(…)` call is resolved **one** level, into that method, unless it carries `@read` or `@write` — so a helper which only mutates is caught, while `@write render()` is not.

#### What counts as a component

These rules have to recognise a v4 component with no type information and without leaving the file. A component always extends something — `Base`, a `with<Service>(…)` mixin, or a local abstract component — so a superclass is necessary, and nowhere near sufficient: `class Store extends Error` must not be told to call a `this.$read()` it does not have.

So the test is a superclass **plus** a second signal in the same class body: a `@component({ … })` decorator, a `static config`, or use of the framework surface off `this` (`$el`, `$refs`, `$options`, `$emit`, `$read`, `$write`, `$services` and the rest). Lifecycle and service hook names are deliberately excluded from that surface — they are what `no-write-in-read-phase` keys on, so counting them would make the test circular.

This keeps a subclass of a local abstract component, whose base is in another file, and it keeps `Base` itself out: `Base` declares `static config` and defines the whole surface, but it extends nothing. A component using none of the three signals anywhere in its body is missed, which is the right way to be wrong — a false negative rather than advice that does not apply.
