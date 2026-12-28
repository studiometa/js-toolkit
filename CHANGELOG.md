# Changelog

All notable changes to this project will be documented in this file. Each pull request adds a fragment in `.changelog/`; the release workflow folds them in here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 4.2.1 - 2026-12-28

### Dependencies

- Update js-devtools/npm-publish action to v4.1.6 ([#897])

[#897]: https://github.com/studiometa/js-toolkit/pull/897

## 4.2.0 - 2026-12-24

### Added

- Add `onEscape()` to the utils: open surfaces share one order, across copies of the package, so `Escape` closes only the last opened one, and neither the surfaces behind it nor a native modal `<dialog>` or `popover="auto"` close on the same press ([#906])

[#906]: https://github.com/studiometa/js-toolkit/pull/906

## 4.1.0 - 2026-12-23

### Added

- **eslint-plugin:** the `v4` config fixes more v3 code with `--fix`: `this.$services.enable('ticked')` and `.disable('ticked')`, a bare `this.$update();`, literal object and array option defaults, and `this.destroyed()` calls ([#904])
- **eslint-plugin:** the `v4` config suggests a replacement for `$children.Foo`, `$terminate()`, `terminated()` and `$log()`, whose v4 counterpart can give another result; apply them in the editor or with `oxlint --fix-suggestions` ([#904])
- **eslint-plugin:** add the `no-removed-imports` rule to the `v4` config: it reports the imports of `createApp`, `withExtraConfig`, `withGroup`, and the `withMount*` and `import*` helpers that v4 removed ([#904])
- **eslint-plugin:** add the `emit-single-payload` rule to the `v4` config: it reports `this.$emit()` with several payloads, or with a literal which is not an object ([#904])

### Fixed

- **eslint-plugin:** `no-destroy-lifecycle` no longer declares `unmounted()` twice when it fixes a class which already has both hooks ([#904])

[#904]: https://github.com/studiometa/js-toolkit/pull/904

## 4.0.0 - 2026-12-23

### Changed

- ⚠️ First stable release of 4.x, on the `latest` dist-tag: it is a rewrite of 3.x, so read [the migration guide](https://js-toolkit.studiometa.dev/guide/migration/v3-to-v4.html) before you upgrade; the changes since 3.9 are listed under the `4.0.0-alpha` and `4.0.0-rc` versions below ([#902])
- Serve the 4.x documentation from [js-toolkit.studiometa.dev](https://js-toolkit.studiometa.dev) and the 3.x documentation from [js-toolkit-v3.studiometa.dev](https://js-toolkit-v3.studiometa.dev); the pages that only 3.x has redirect there ([#902])

[#902]: https://github.com/studiometa/js-toolkit/pull/902

## 4.0.0-rc.4 - 2026-12-17

### Added

- `registerComponent()`, `registerComponents()` and `registerManifest()` return a promise that resolves when the call's own work has settled: the document query, the reconciliation of each element found and the eager mounts of the call's names, eager lazy entries included (their import, registration and mount); it does not wait for conditional mount strategies, other registration calls or elements inserted later, and it never rejects — failures are still reported as diagnostics ([#900])

### Changed

- `registerComponent()`, `registerComponents()` and `registerManifest()` no longer reconcile the page in the caller's task: they register their names and return, then find the matching elements and reconcile each one in its own background task, so registering many components over a large page no longer blocks the main thread; wait with `whenDOMSettled()` for the instances to exist ([#900])

### Fixed

- Mount the components of an eager lazy entry in the background lane, one task per element, like any eager component, instead of in the continuation of its import: modules that resolve together, such as preloaded chunks, no longer mount all their components in one long task ([#900])
- Scan the document once per `registerManifest()` or `registerComponents()` call instead of once per name, so registering a manifest built from a glob no longer walks the page once per entry ([#900])
- Register the class of a lazy module in a background task of its own once it lands, instead of in the continuation of its import: modules that resolve together, such as preloaded chunks, no longer register their families, option attributes and scans in one long task ([#900])
- Read the active breakpoint once per reconciliation batch instead of once per element: inserting many components, or crossing a breakpoint over them, no longer asks the breakpoint service again for each of them ([#900])
- Ignore a lazy module that lands after `resetRegistry()`, instead of registering it in the new registry ([#900])

[#900]: https://github.com/studiometa/js-toolkit/pull/900

## 4.0.0-rc.3 - 2026-11-23

### Dependencies

- Update weareikko/code-review action to v0.11.3 ([#885])

[#885]: https://github.com/studiometa/js-toolkit/pull/885

## 4.0.0-rc.2 - 2026-11-18

### Dependencies

- Update dependency vitest to v4.1.11 [security] ([#880])

[#880]: https://github.com/studiometa/js-toolkit/pull/880

## 4.0.0-rc.1 - 2026-11-18

### Fixed

- Emit every breakpoint crossing, even when a resize handler, a `media:` mount strategy or another listener reads the breakpoint before the breakpoint service hears the change: responsive components, responsive options and `option<Name>Changed()` hooks no longer miss it (#894) ([#895])

[#895]: https://github.com/studiometa/js-toolkit/pull/895

## 4.0.0-rc.0 - 2026-11-18

### Fixed

- Skip elements that are not rendered or are `inert` in `trapFocus()`, so the focus no longer gets stuck or escapes the trap when its first or last candidate is hidden (#883) ([#893])

[#893]: https://github.com/studiometa/js-toolkit/pull/893

## 4.0.0-alpha.5 - 2026-11-16

### Dependencies

- Update dependency @oxlint/plugins to v1.93.0 ([#887])

[#887]: https://github.com/studiometa/js-toolkit/pull/887

## 4.0.0-alpha.4 - 2026-11-09

### Dependencies

- Update weareikko/changelog action to v0.1.3 ([#889])

[#889]: https://github.com/studiometa/js-toolkit/pull/889

## 4.0.0-alpha.3 - 2026-11-02

### Dependencies

- Update dependency vite to v8.2.4 [security] ([#890])

[#890]: https://github.com/studiometa/js-toolkit/pull/890

## 4.0.0-alpha.2 - 2026-10-15

### Added

- Ship the `studiometa-js-toolkit` agent skill in `@studiometa/js-toolkit` and the `studiometa-eslint-plugin-js-toolkit` agent skill in `@studiometa/eslint-plugin-js-toolkit`, linked from `node_modules` with `npx skills experimental_sync` ([#888])

[#888]: https://github.com/studiometa/js-toolkit/pull/888

## [4.0.0-alpha.1](https://github.com/studiometa/js-toolkit/compare/4.0.0-alpha.0..4.0.0-alpha.1) (2026-08-27)

### Fixed

- Export `SmoothToRecord` from `@studiometa/js-toolkit/utils`. It is the return type of the record overload of `smoothTo()`, so it is part of the public signature, but the barrel named only `SmoothTo` and `SmoothToOptions` and the type never reached `dist` — a consumer holding the record in a field or a signature could not write its type. Found by the `@studiometa/ui` v2 port, which had to copy the interface into its own source ([#873](https://github.com/studiometa/js-toolkit/pull/873))

## [4.0.0-alpha.0](https://github.com/studiometa/js-toolkit/compare/3.9.0..4.0.0-alpha.0) (2026-08-26)

**4.0 is a rewrite, and this is its first published release.** It goes to the `next` dist-tag, so `latest` still installs 3.x. The API is stable and documented; the alpha label says it has not yet run on a production project.

Read [the migration guide](https://js-toolkit-v4.studiometa.dev/guide/migration/v3-to-v4.html) before upgrading. `DESIGN.md` states what v4 does and `RATIONALE.md` states why, which options were refused, and what the measurements are.

One sentence carries the change: **the registry is the framework, and the DOM is the component tree.** An instance exists because its element is in the document and its class is registered. In 3.x a parent constructed its children and a child had to find its parent; in 4.0 neither happens.

### Added

- Provide/inject in core, with the shape of Vue and the mechanics of the WICG context protocol: `$provide`, `$inject`, `$injectSync`, `createContext`, `subscribeContext`, and a `signal` primitive whose delivery is reentrancy-safe
- `$watchChildren()` and `@children()`, live DOM-ordered collections that answer for a child appearing after mount, matched by class so a named subclass is included
- Delegated `on<Child><Event>`, `onWindow<Event>` and `onDocument<Event>` handlers, resolved by name and bound once per mount cycle
- Mount strategies on one attribute — `data-mount="visible[:<rootMargin>]"`, `in-view`, `idle`, `interaction`, `media` — replacing the decorators that wrapped a constructor
- Lazy manifests: `defineManifest()`, `registerManifest()`, `fromMetaGlob()` and `fromWebpackContext()`
- A service layer that is lazy and reference-counted, with `toggle()` to suspend a subscription inside a mount cycle, plus `useInView`, `useScrollProgress`, `useDrag`, `useKey`, `useMediaQuery` and `perTarget`
- Test helpers on `@studiometa/js-toolkit/test`: `mount`, `settle`, `frames`, `waitFor`, `recordEvents`, `countRequestedFrames` and `resetDom`
- A cancelable diagnostic channel with stable codes, plus `$warn()` and `$error()` on every instance
- `swap()` for DOM content replacement, native view transitions, `$id`, and a `utils` surface chosen by what consumers needed

### Changed

- **Breaking:** `mounted()` returns its cleanup function instead of pairing with `destroyed()`, and the lifecycle vocabulary is `mount`/`unmount` only — both reversible
- **Breaking:** `$options` is a read-only view over the attributes, typed `Readonly<…>`. Every option is responsive
- **Breaking:** `config` merges along the prototype chain, so a subclass no longer respreads its parent's refs and components
- **Breaking:** a boolean option reads presence, and `data-option-no-<name>` turns a true-default off
- **Breaking:** an `Object` or `Array` option default must be a factory function

### Removed

- **Breaking:** `$children`, `$parent`, `$root`, `$update()`, `$terminate()`, `terminated()`, `updated()`, `config.emits`, `$services.enable()`/`.disable()`, and the constructor-wrapping mount decorators. `@studiometa/eslint-plugin-js-toolkit` flags every one of them through `configs.v4`

### Notes

- The 3.x line continues on the [`3.x` branch](https://github.com/studiometa/js-toolkit/tree/3.x), which keeps `latest`, its documentation at [js-toolkit.studiometa.dev](https://js-toolkit.studiometa.dev), and its own entries in this file
- Two v4 fixes landed after the documentation was written: a service is now identified by what it observes rather than by the order its options were written ([#839](https://github.com/studiometa/js-toolkit/pull/839)), and a handler stacking `@on` with `@read` or `@write` no longer binds twice ([#840](https://github.com/studiometa/js-toolkit/pull/840))

## [v3.9.0](https://github.com/studiometa/js-toolkit/compare/3.8.2..3.9.0) (2026-08-10)

### Added

- Add a `no-internal-barrel-import` lint rule reporting relative barrel imports inside the package, not part of the recommended config ([#757](https://github.com/studiometa/js-toolkit/pull/757))
- Add `npm run measure` reporting the module graph of every published entry point, with `--json` and `--compare` to diff two runs ([#757](https://github.com/studiometa/js-toolkit/pull/757))
- Add per-symbol subpath exports: every root barrel export is now reachable at its own top-level subpath (`@studiometa/js-toolkit/Base`) and every util at `@studiometa/js-toolkit/utils/<name>`, each resolving as both the named and the default export, so a single symbol can be imported without going through a barrel ([#753](https://github.com/studiometa/js-toolkit/pull/753))
- Add a framework-level autoload engine mounting components from a manifest on demand — `autoload`, `defineManifest`, `registerManifest`, `registerManifests`, `composeManifests`, `ComponentLoader`, and the `fromMetaGlob` / `fromWebpackContext` module adapters — with `eager`, `visible`, `idle` and `interaction` load strategies, overridable per element with the `data-load` attribute ([#753](https://github.com/studiometa/js-toolkit/pull/753))

### Changed

- Every per-symbol subpath and every internal import now resolves to the module declaring the symbol instead of going through a barrel, cutting the module graph of an entry point by 85% in both bytes and requests when served by a CDN — unchanged for bundled consumers, which tree-shook the difference away ([#757](https://github.com/studiometa/js-toolkit/pull/757))
- `no-deep-utils-import` no longer reports the per-symbol util subpaths added in v3.9.0-beta.0, and no longer autofixes them to the `utils` barrel — only paths reaching into the package layout (`utils/math/damp.js`) are reported now ([#757](https://github.com/studiometa/js-toolkit/pull/757))

### Fixed

- Fix every entry point of the package failing to link when served through esm.sh — the per-symbol subpath keys differed from a real module path only by the extension (`./utils/debounce` vs `utils/debounce.js`), so esm.sh gave the same URL to the subpath stub and to the implementation it re-exports and the served module ended up importing itself; the emitted modules are now nested under `dist/` inside the published package, keeping the file paths disjoint from the subpath keys ([#755](https://github.com/studiometa/js-toolkit/pull/755))

## [v3.9.0-beta.2](https://github.com/studiometa/js-toolkit/compare/3.9.0-beta.1..3.9.0-beta.2) (2026-08-10)

### Changed

- Every per-symbol subpath and every internal import now resolves to the module declaring the symbol instead of going through a barrel, cutting the module graph of an entry point by 85% in both bytes and requests when served by a CDN — unchanged for bundled consumers, which tree-shook the difference away ([#757](https://github.com/studiometa/js-toolkit/pull/757))
- `no-deep-utils-import` no longer reports the per-symbol util subpaths added in v3.9.0-beta.0, and no longer autofixes them to the `utils` barrel — only paths reaching into the package layout (`utils/math/damp.js`) are reported now ([#757](https://github.com/studiometa/js-toolkit/pull/757))

### Added

- Add a `no-internal-barrel-import` lint rule reporting relative barrel imports inside the package, not part of the recommended config ([#757](https://github.com/studiometa/js-toolkit/pull/757))
- Add `npm run measure` reporting the module graph of every published entry point, with `--json` and `--compare` to diff two runs ([#757](https://github.com/studiometa/js-toolkit/pull/757))

## [v3.9.0-beta.1](https://github.com/studiometa/js-toolkit/compare/3.9.0-beta.0..3.9.0-beta.1) (2026-08-10)

### Fixed

- Fix every entry point of the package failing to link when served through esm.sh — the per-symbol subpath keys differed from a real module path only by the extension (`./utils/debounce` vs `utils/debounce.js`), so esm.sh gave the same URL to the subpath stub and to the implementation it re-exports and the served module ended up importing itself; the emitted modules are now nested under `dist/` inside the published package, keeping the file paths disjoint from the subpath keys ([#755](https://github.com/studiometa/js-toolkit/pull/755))

## [v3.9.0-beta.0](https://github.com/studiometa/js-toolkit/compare/3.8.2..3.9.0-beta.0) (2026-08-06)

### Added

- Add per-symbol subpath exports: every root barrel export is now reachable at its own top-level subpath (`@studiometa/js-toolkit/Base`) and every util at `@studiometa/js-toolkit/utils/<name>`, each resolving as both the named and the default export, so a single symbol can be imported without going through a barrel ([#753](https://github.com/studiometa/js-toolkit/pull/753))
- Add a framework-level autoload engine mounting components from a manifest on demand — `autoload`, `defineManifest`, `registerManifest`, `registerManifests`, `composeManifests`, `ComponentLoader`, and the `fromMetaGlob` / `fromWebpackContext` module adapters — with `eager`, `visible`, `idle` and `interaction` load strategies, overridable per element with the `data-load` attribute ([#753](https://github.com/studiometa/js-toolkit/pull/753))

## [v3.8.2](https://github.com/studiometa/js-toolkit/compare/3.8.1..3.8.2) (2026-08-06)

### Fixed

- Fix the `version` export shipping the unresolved `__VERSION__` placeholder in its generated type declaration — the built `.d.ts` now carries the exact published version as a literal type, and the version is injected into both the JavaScript output and the type declaration at build time

## [v3.8.1](https://github.com/studiometa/js-toolkit/compare/3.8.0..3.8.1) (2026-08-05)

### Fixed

- Replace `export *` barrel re-exports with explicit named re-exports so named imports keep resolving when the package is served through esm.sh — esm.sh externalizes internal modules shared across entry points and turns `export * from "<external>"` into a runtime merge that a static `import { name }` cannot see ([#752](https://github.com/studiometa/js-toolkit/pull/752))

## [v3.8.0](https://github.com/studiometa/js-toolkit/compare/3.7.0..3.8.0) (2026-07-23)

### Added

- Add a `registerComponents(...ctors)` helper to register and mount several components at once, wrapping `registerComponent` and accepting the same component forms — components register independently, so one failure (e.g. a rejected dynamic import) does not block the others

### Fixed

- Fix `registerComponent` throwing on a dynamic `import(...)` — the module's `default` export is now unwrapped automatically, and a `() => import(...)` factory function is also accepted, matching how lazy child components are declared
- `registerComponent` now mounts each matching element independently: an element that fails to mount is skipped and logged in development instead of rejecting the whole call

## [v3.7.0](https://github.com/studiometa/js-toolkit/compare/3.6.2..3.7.0) (2026-07-20)

### Added

- Add optional scoped group resolution to the `withGroup` decorator via `getScope`/`getGroup` callbacks, with a new `getScopedGroups(scope)` helper to enumerate a scope's groups ([#739](https://github.com/studiometa/js-toolkit/issues/739), [#741](https://github.com/studiometa/js-toolkit/pull/741))
- Add a `fold(value, min, max)` math util reflecting a value back and forth within a range, ping-pong style, completing the `clamp` / `wrap` pair ([#742](https://github.com/studiometa/js-toolkit/issues/742), [#743](https://github.com/studiometa/js-toolkit/pull/743))

### Fixed

- Fix `wrap` returning `NaN` for non-finite ranges — the value is now returned unchanged ([#742](https://github.com/studiometa/js-toolkit/issues/742), [#743](https://github.com/studiometa/js-toolkit/pull/743))

## [v3.6.2](https://github.com/studiometa/js-toolkit/compare/3.6.1..3.6.2) (2026-07-13)

### Changed

- Warn in development when a component is registered under a name already used by a different component, instead of silently ignoring it — registration stays first-writer-wins, mirroring `customElements.define` ([#736](https://github.com/studiometa/js-toolkit/pull/736))

## [v3.6.1](https://github.com/studiometa/js-toolkit/compare/3.6.0..3.6.1) (2026-07-13)

### Fixed

- Fix `$parent`/`$root` returning `null` in a child's `mounted()` for async/lazy-declared components ([#732](https://github.com/studiometa/js-toolkit/issues/732))

## [v3.6.0](https://github.com/studiometa/js-toolkit/compare/3.6.0-beta.2..3.6.0) (2026-07-13)

### Added

- **ESLint Plugin:** add `prefer-destructured-lookups` rule — warns when `this.$refs`, `this.$options` or `this.$children` members are accessed more than once in the same method without being destructured ([#729](https://github.com/studiometa/js-toolkit/pull/729))
- **ESLint Plugin:** add `no-dollar-prefix` rule — disallows user-defined instance methods and properties prefixed with `$` in `Base` subclasses, as `$` is reserved for framework members ([#729](https://github.com/studiometa/js-toolkit/pull/729))
- **ESLint Plugin:** add `require-destroyed-cleanup` rule — requires a `destroyed()` method in `Base` subclasses that use `setTimeout`, `setInterval` or `requestAnimationFrame` to prevent memory leaks ([#729](https://github.com/studiometa/js-toolkit/pull/729))
- Add performance benchmarks for `__parent` resolution and component queries ([#730](https://github.com/studiometa/js-toolkit/pull/730), [4112247e](https://github.com/studiometa/js-toolkit/commit/4112247e), [1ecf9d37](https://github.com/studiometa/js-toolkit/commit/1ecf9d37))
- Document component data flow between parent and child components and add a v3 → v4 migration guide ([#731](https://github.com/studiometa/js-toolkit/pull/731))

### Changed

- **Performance**
  - Improve `$parent` and `$root` resolution by walking the DOM ancestors and reading each element's `__base__` map instead of scanning every instance, making it O(tree depth) instead of O(N instances) ([#730](https://github.com/studiometa/js-toolkit/pull/730), [39895c51](https://github.com/studiometa/js-toolkit/commit/39895c51))
  - Improve element-scoped `$query` and `$queryAll` (`queryComponent`/`queryComponentAll` with a `from` element) by resolving matches through a scoped DOM traversal instead of a global instance scan ([#730](https://github.com/studiometa/js-toolkit/pull/730), [7f12b364](https://github.com/studiometa/js-toolkit/commit/7f12b364))
- Element-scoped `queryComponent`/`queryComponentAll` now return results in DOM order instead of mount order, and return a single instance when several live components share the same name on the same element ([#730](https://github.com/studiometa/js-toolkit/pull/730), [7f12b364](https://github.com/studiometa/js-toolkit/commit/7f12b364))

## [v3.6.0-beta.2](https://github.com/studiometa/js-toolkit/compare/3.6.0-beta.1..3.6.0-beta.2) (2026-05-12)

### Added

- **ESLint Plugin:** add 6 new rules for emits, components and options ([#728](https://github.com/studiometa/js-toolkit/pull/728), [4a7d657f](https://github.com/studiometa/js-toolkit/commit/4a7d657f))

## [v3.6.0-beta.1](https://github.com/studiometa/js-toolkit/compare/3.5.0..3.6.0-beta.0) (2026-05-07)

### Added

- Add `@studiometa/eslint-plugin-js-toolkit` package with 20 rules enforcing best practices for `@studiometa/js-toolkit` projects ([#726](https://github.com/studiometa/js-toolkit/pull/726), [e2477e79](https://github.com/studiometa/js-toolkit/commit/e2477e79))

## [v3.6.0-beta.0](https://github.com/studiometa/js-toolkit/compare/3.5.0..3.6.0-beta.0) (2026-04-21)

### Added

- Add browser storage utilities: `createStorage`, `useLocalStorage`, `useSessionStorage`, `useUrlSearchParams`, `useUrlSearchParamsInHash` ([#671](https://github.com/studiometa/js-toolkit/pull/671))
- Add `logTree` helper to inspect the component tree from the console ([#654](https://github.com/studiometa/js-toolkit/pull/654))
- Add performance benchmarks for tween, animate, transform, services and Base internals ([#722](https://github.com/studiometa/js-toolkit/pull/722))
- Add CodSpeed CI integration for continuous performance tracking ([#723](https://github.com/studiometa/js-toolkit/pull/723))

### Changed

- **Performance**
  - Improve `animate` progress updates by pre-computing keyframe deltas at creation time and optimizing progress aggregation and hot-path reads ([#721](https://github.com/studiometa/js-toolkit/pull/721), [b86c67b2](https://github.com/studiometa/js-toolkit/commit/b86c67b2), [893c2e84](https://github.com/studiometa/js-toolkit/commit/893c2e84), [7fd6d4ea](https://github.com/studiometa/js-toolkit/commit/7fd6d4ea), [051c8f53](https://github.com/studiometa/js-toolkit/commit/051c8f53), [3f1e449e](https://github.com/studiometa/js-toolkit/commit/3f1e449e), [9a155066](https://github.com/studiometa/js-toolkit/commit/9a155066))
  - Improve `RafService.trigger` by batching scheduler calls, reducing closure creation from 2N to 2 per cycle ([#721](https://github.com/studiometa/js-toolkit/pull/721), [4704b1a8](https://github.com/studiometa/js-toolkit/commit/4704b1a8))
  - Improve `ScrollService.updateProps` by caching scroll max values and refreshing them on resize and scrolling-element size changes ([#721](https://github.com/studiometa/js-toolkit/pull/721), [001fbbef](https://github.com/studiometa/js-toolkit/commit/001fbbef), [d7352b26](https://github.com/studiometa/js-toolkit/commit/d7352b26), [b8b6cc8e](https://github.com/studiometa/js-toolkit/commit/b8b6cc8e))
  - Improve `transform` and `tween` by replacing `isDefined()` with inline `!== undefined` checks ([#721](https://github.com/studiometa/js-toolkit/pull/721), [cdb5db8b](https://github.com/studiometa/js-toolkit/commit/cdb5db8b), [f6276353](https://github.com/studiometa/js-toolkit/commit/f6276353))
  - Improve `getAllProperties` by replacing O(n²) array spread with O(n) push ([#721](https://github.com/studiometa/js-toolkit/pull/721), [d52459f6](https://github.com/studiometa/js-toolkit/commit/d52459f6))

### Fixed

- **Performance**
  - Keep `getInstances()` defensive copy to avoid exposing internal mutable storage ([#721](https://github.com/studiometa/js-toolkit/pull/721), [104eee26](https://github.com/studiometa/js-toolkit/commit/104eee26))
  - Fix `animate()` custom property compilation when a property is missing from the next keyframe ([#721](https://github.com/studiometa/js-toolkit/pull/721), [d16c334e](https://github.com/studiometa/js-toolkit/commit/d16c334e))
- Fix `closestComponent` returning non-ancestor instances ([#724](https://github.com/studiometa/js-toolkit/pull/724), [e027c616](https://github.com/studiometa/js-toolkit/commit/e027c616))

## [v3.5.0](https://github.com/studiometa/js-toolkit/compare/3.4.3..3.5.0) (2026-03-25)

### Added

- Add `queryComponent`, `queryComponentAll` and `closestComponent` helper functions ([#629](https://github.com/studiometa/js-toolkit/issues/629), [#669](https://github.com/studiometa/js-toolkit/pull/669))
- Add `$query(name)` and `$closest(name)` methods on `Base` ([#694](https://github.com/studiometa/js-toolkit/issues/694), [#711](https://github.com/studiometa/js-toolkit/pull/711))
- Add `defineFeatures()` helper to configure features without `createApp` ([#691](https://github.com/studiometa/js-toolkit/issues/691), [#712](https://github.com/studiometa/js-toolkit/pull/712))

### Deprecated

- Deprecate `$parent`, `$children` and `$root` instance properties in favor of `$closest(name)` and `$query(name)` ([#694](https://github.com/studiometa/js-toolkit/issues/694))

## [v3.4.3](https://github.com/studiometa/js-toolkit/compare/3.4.2..3.4.3) (2025-11-13)

### Fixed

- Fix `$parent` property being `null` in a child `mounted` hook ([#702](https://github.com/studiometa/js-toolkit/pull/702), [bac5bfc6](https://github.com/studiometa/js-toolkit/commit/bac5bfc6))

## [v3.4.2](https://github.com/studiometa/js-toolkit/compare/3.4.1..3.4.2) (2025-11-13)

### Fixed

- Fix resolving the `$parent` property ([#699](https://github.com/studiometa/js-toolkit/issues/699), [#700](https://github.com/studiometa/js-toolkit/pull/700), [c4dc45de](https://github.com/studiometa/js-toolkit/commit/c4dc45de))

## [v3.4.1](https://github.com/studiometa/js-toolkit/compare/3.4.0..3.4.1) (2025-11-06)

### Fixed

- Fix registering child components ([#690](https://github.com/studiometa/js-toolkit/issues/690), [#692](https://github.com/studiometa/js-toolkit/pull/692), [3ee1cc3b](https://github.com/studiometa/js-toolkit/commit/3ee1cc3b), [ef440d32](https://github.com/studiometa/js-toolkit/commit/ef440d32))

## [v3.4.0](https://github.com/studiometa/js-toolkit/compare/3.3.0..3.4.0) (2025-11-03)

### Added

- Add support for automatic detection of newly injected components ([#562](https://github.com/studiometa/js-toolkit/issues/562), [#683](https://github.com/studiometa/js-toolkit/pull/683), [7f8922b9](https://github.com/studiometa/js-toolkit/commit/7f8922b9))

### Changed

- Improve the `BaseInterface` types ([#683](https://github.com/studiometa/js-toolkit/pull/683), [6d25553d](https://github.com/studiometa/js-toolkit/commit/6d25553d), [0acafe51](https://github.com/studiometa/js-toolkit/commit/0acafe51))
- **cache:** ensure the cache is shared globally between multiple instances of the package ([#684](https://github.com/studiometa/js-toolkit/pull/684), [8e726e8d](https://github.com/studiometa/js-toolkit/commit/8e726e8d))

### Fixed

- Fix a bug when trying to destroy already destroyed instances ([#683](https://github.com/studiometa/js-toolkit/pull/683), [b3686378](https://github.com/studiometa/js-toolkit/commit/b3686378))
- **cache:** fix normalizing the key into an array ([#684](https://github.com/studiometa/js-toolkit/pull/684), [d7d7bcb9](https://github.com/studiometa/js-toolkit/commit/d7d7bcb9))

## [v3.3.0](https://github.com/studiometa/js-toolkit/compare/3.2.0..3.3.0) (2025-10-29)

### Added

- **withGroup:** add support for namespaces ([#681](https://github.com/studiometa/js-toolkit/pull/681), [3e50e1f9](https://github.com/studiometa/js-toolkit/commit/3e50e1f9))

### Changed

- **withGroup:** improve types ([#681](https://github.com/studiometa/js-toolkit/pull/681), [fa723cfd](https://github.com/studiometa/js-toolkit/commit/fa723cfd))

### Fixed

- **withGroup:** do not include instances disconnected from the DOM in groups ([#680](https://github.com/studiometa/js-toolkit/issues/680), [#681](https://github.com/studiometa/js-toolkit/pull/681), [e214ba38](https://github.com/studiometa/js-toolkit/commit/e214ba38))

## [v3.2.0](https://github.com/studiometa/js-toolkit/compare/3.1.1..3.2.0) (2025-10-21)

### Added

- Add a `registerComponent` helper function ([#672](https://github.com/studiometa/js-toolkit/pull/672), [7a51eac1](https://github.com/studiometa/js-toolkit/commit/7a51eac1), [#676](https://github.com/studiometa/js-toolkit/pull/676), [bf0957cd](https://github.com/studiometa/js-toolkit/commit/bf0957cd))
- Add a `withGroup` decorator ([#655](https://github.com/studiometa/js-toolkit/pull/655), [ec57d5a4](https://github.com/studiometa/js-toolkit/commit/ec57d5a4))
- **createElement:** add support for data attributes as objects ([d6dbb337](https://github.com/studiometa/js-toolkit/commit/d6dbb337))

### Fixed

- Fix calling the `$register` static method multiple times ([#672](https://github.com/studiometa/js-toolkit/pull/672), [409115f7](https://github.com/studiometa/js-toolkit/commit/409115f7))
- Improve instances storage ([#673](https://github.com/studiometa/js-toolkit/pull/673), [42380a73](https://github.com/studiometa/js-toolkit/commit/42380a73))
- **useDrag:** do not drag when touch has multiple touches ([studiometa/ui#437](https://github.com/studiometa/ui/issues/437), [#674](https://github.com/studiometa/js-toolkit/pull/674), [6ec11f96](https://github.com/studiometa/js-toolkit/commit/6ec11f96))

### Changed

- Refactor reference to components' instances on the root element ([#672](https://github.com/studiometa/js-toolkit/pull/672), [9c0227ac](https://github.com/studiometa/js-toolkit/commit/9c0227ac))

## [v3.1.1](https://github.com/studiometa/js-toolkit/compare/3.1.0..3.1.1) (2025-08-29)

### Added

- **smoothTo:** add an `add(value)` method to the controls ([#666](https://github.com/studiometa/js-toolkit/pull/666), [b8cda690](https://github.com/studiometa/js-toolkit/commit/b8cda690))

### Changed

- **smoothTo:** refactor to reduce export size ([#665](https://github.com/studiometa/js-toolkit/pull/665), [a8bda8f7](https://github.com/studiometa/js-toolkit/commit/a8bda8f7))

## [v3.1.0](https://github.com/studiometa/js-toolkit/compare/3.0.5..3.1.0) (2025-08-27)

### Added

- Add a `random` utility function ([#662](https://github.com/studiometa/js-toolkit/pull/662), [a25247a5](https://github.com/studiometa/js-toolkit/commit/a25247a5))
- Add a `smoothTo` utility function ([#660](https://github.com/studiometa/js-toolkit/pull/660), [f4d7b349](https://github.com/studiometa/js-toolkit/commit/f4d7b349))
- Add a `wrap` utility function ([#660](https://github.com/studiometa/js-toolkit/pull/660), [866ed3a4](https://github.com/studiometa/js-toolkit/commit/866ed3a4))
- Add a `spring` function ([#660](https://github.com/studiometa/js-toolkit/pull/660), [1e06f792](https://github.com/studiometa/js-toolkit/commit/1e06f792))
- **tween:** add support for spring physics ([#660](https://github.com/studiometa/js-toolkit/pull/660), [fe079359](https://github.com/studiometa/js-toolkit/commit/fe079359))
- **animate:** add support for spring physics ([#660](https://github.com/studiometa/js-toolkit/pull/660), [fe079359](https://github.com/studiometa/js-toolkit/commit/fe079359))
- **useRaf:** add a `delta` property to the props ([#657](https://github.com/studiometa/js-toolkit/pull/657), [ca9fe570](https://github.com/studiometa/js-toolkit/commit/ca9fe570))

### Fixed

- **transform:** do not throw when element is not defined ([#658](https://github.com/studiometa/js-toolkit/issues/658), [#659](https://github.com/studiometa/js-toolkit/pull/659), [11f49a17](https://github.com/studiometa/js-toolkit/commit/11f49a17))

## [v3.0.5](https://github.com/studiometa/js-toolkit/compare/3.0.4..3.0.5) (2025-07-23)

### Changed

- **withScrolledInView:** improve performance ([#645](https://github.com/studiometa/js-toolkit/pull/645), [83b65f16](https://github.com/studiometa/js-toolkit/commit/83b65f16))
- **useScroll:** avoid layout thrashing ([#645](https://github.com/studiometa/js-toolkit/pull/645), [158d0b66](https://github.com/studiometa/js-toolkit/commit/158d0b66))

### Fixed

- **scrollTo:** fix scroll to be always instant ([#644](https://github.com/studiometa/js-toolkit/pull/644), [6e018553](https://github.com/studiometa/js-toolkit/commit/6e018553))

## [v3.0.4](https://github.com/studiometa/js-toolkit/compare/3.0.3..3.0.4) (2025-05-12)

### Changed

- **useDrag:** enable static access to the drag service modes ([#628](https://github.com/studiometa/js-toolkit/pull/628), [8253e4c9](https://github.com/studiometa/js-toolkit/commit/8253e4c9))

## [v3.0.3](https://github.com/studiometa/js-toolkit/compare/3.0.2..3.0.3) (2025-05-09)

### Changed

- **useResize:**
  - improve types ([4ee26087](https://github.com/studiometa/js-toolkit/commit/4ee26087))
  - improve breakpoint read performance ([#589](https://github.com/studiometa/js-toolkit/pull/589), [4da5ed4c](https://github.com/studiometa/js-toolkit/commit/4da5ed4c))
- **useDrag:** refactor MODES to the service props ([#618](https://github.com/studiometa/js-toolkit/pull/618), [88c8bb54](https://github.com/studiometa/js-toolkit/commit/88c8bb54))
- Reuse the existing `domScheduler` ([#607](https://github.com/studiometa/js-toolkit/issues/607), [#608](https://github.com/studiometa/js-toolkit/pull/608), [ebf96d2b](https://github.com/studiometa/js-toolkit/commit/ebf96d2b))

## [v3.0.2](https://github.com/studiometa/js-toolkit/compare/3.0.1..3.0.2) (2025-04-09)

### Changed

- Add support for llms.txt file in VitePress ([40ab786a](https://github.com/studiometa/js-toolkit/commit/40ab786a))
- Update dependencies ([0232d7ef](https://github.com/studiometa/js-toolkit/commit/0232d7ef))
- Fix tests ([#601](https://github.com/studiometa/js-toolkit/pull/601), [7f6d88f1](https://github.com/studiometa/js-toolkit/commit/7f6d88f1))
- Update test dependencies ([#601](https://github.com/studiometa/js-toolkit/pull/601), [df3ec8e2](https://github.com/studiometa/js-toolkit/commit/df3ec8e2))
- Update root dependencies ([#601](https://github.com/studiometa/js-toolkit/pull/601), [7dfe5079](https://github.com/studiometa/js-toolkit/commit/7dfe5079))
- Update demo dependencies ([#601](https://github.com/studiometa/js-toolkit/pull/601), [d82112b2](https://github.com/studiometa/js-toolkit/commit/d82112b2))
- Update docs dependencies ([#601](https://github.com/studiometa/js-toolkit/pull/601), [05a36b71](https://github.com/studiometa/js-toolkit/commit/05a36b71))

## [v3.0.1](https://github.com/studiometa/js-toolkit/compare/3.0.0..3.0.1) (2025-02-11)

### Added

- **cache:** add support for single key ([#583](https://github.com/studiometa/js-toolkit/pull/583), [13e8bf28](https://github.com/studiometa/js-toolkit/commit/13e8bf28))

### Fixed

- **withScrolledInView:** fix `scrolledInView` method not being triggered on mount ([#584](https://github.com/studiometa/js-toolkit/pull/584), [244f1c57](https://github.com/studiometa/js-toolkit/commit/244f1c57))
- **Base:** fix types ([c83219b0](https://github.com/studiometa/js-toolkit/commit/c83219b0))

## [v3.0.0](https://github.com/studiometa/js-toolkit/compare/2.12.0..3.0.0) (2025-01-16)

After 9 months of development, v3.0 is finally here! It is packed with more stability, capabilities and without previously deprecated APIs. Make sure to read the [migration guide](https://js-toolkit.studiometa.dev/guide/migration/v2-to-v3.html) to learn more about all the changes and how to upgrade, as you will need to edit some parts of existing components.

### Added

- **Base:** add a `$config` getter to access the resolved configuration ([#543](https://github.com/studiometa/js-toolkit/pull/543), [e4b0fe4d](https://github.com/studiometa/js-toolkit/commit/e4b0fe4d))
- Add loading helpers ([#520](https://github.com/studiometa/js-toolkit/pull/520), [c52bbab](https://github.com/studiometa/js-toolkit/commit/c52bbab))
- Add support for custom DOM element name to register components ([#514](https://github.com/studiometa/js-toolkit/pull/514), [fe3518a](https://github.com/studiometa/js-toolkit/commit/fe3518a))
- **withResponsiveOptions:** add support for defining responsive options in the decorator ([e6543c4](https://github.com/studiometa/js-toolkit/commit/e6543c4))
- Add `camelCase`, `pascalCase`, `snakeCase` and `dashCase` functions ([#506](https://github.com/studiometa/js-toolkit/pull/506), [c753a16](https://github.com/studiometa/js-toolkit/commit/c753a16))
- Add a `memo` function as a simpler and smaller `memoize` alternative ([#506](https://github.com/studiometa/js-toolkit/pull/506), [980a0b3](https://github.com/studiometa/js-toolkit/commit/980a0b3))
- Add support for defining an option default value with a function ([#478](https://github.com/studiometa/js-toolkit/pull/478))
- Add shorthand props on the scroll service for easier destructuring ([#432](https://github.com/studiometa/js-toolkit/pull/432))
- Add a `getInstances` helper function ([#428](https://github.com/studiometa/js-toolkit/pull/428))
- Add a `createRange` utility function ([#426](https://github.com/studiometa/js-toolkit/pull/426), [2cb2bac](https://github.com/studiometa/js-toolkit/commit/2cb2bac))
- Add an `easeLinear` function ([#425](https://github.com/studiometa/js-toolkit/pull/425))
- Add support for `Symbol` as service keys ([#559](https://github.com/studiometa/js-toolkit/pull/559), [7ce96a41](https://github.com/studiometa/js-toolkit/commit/7ce96a41))
- Add a `withMutation` decorator ([#559](https://github.com/studiometa/js-toolkit/pull/559), [fdce27a2](https://github.com/studiometa/js-toolkit/commit/fdce27a2))
- Add a `useMutation` service ([#559](https://github.com/studiometa/js-toolkit/pull/559), [0c804b79](https://github.com/studiometa/js-toolkit/commit/0c804b79))
- Add a `cache` utility function ([#559](https://github.com/studiometa/js-toolkit/pull/559), [b3fe8080](https://github.com/studiometa/js-toolkit/commit/b3fe8080))
- Add a `createElement` function ([#548](https://github.com/studiometa/js-toolkit/pull/548), [a6417f2f](https://github.com/studiometa/js-toolkit/commit/a6417f2f))
- Add support for defining breakpoints when using the resize service ([#323](https://github.com/studiometa/js-toolkit/pull/323))
- Add `randomInt` and `randomItem` utility functions ([#398](https://github.com/studiometa/js-toolkit/pull/398))
- Add `isNull` and `isEmpty` utility functions ([#320](https://github.com/studiometa/js-toolkit/pull/320))
- Add an `isEmptyString` utility function ([9f8a9f5](https://github.com/studiometa/js-toolkit/commit/9f8a9f5), [9be5528](https://github.com/studiometa/js-toolkit/commit/9be5528))
- Add support for a `smooth` option for `tween` and `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for a `delay` option for `tween` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for a `stagger` option for `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for `duration` and `stagger` options as functions for `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add a `mean` utility function ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for custom duration and easing function for `scrollTo` ([#418](https://github.com/studiometa/js-toolkit/pull/418))

### Fixed

- Fix a circular dependency ([#573](https://github.com/studiometa/js-toolkit/pull/573), [93791018](https://github.com/studiometa/js-toolkit/commit/93791018))
- **Base:** prevent callling the `$mount` method multiple times ([#543](https://github.com/studiometa/js-toolkit/pull/543), [da1fa92a](https://github.com/studiometa/js-toolkit/commit/da1fa92a))
- **Base:** fix `$mount` and `$update` method never resolving ([#542](https://github.com/studiometa/js-toolkit/issues/542), [#543](https://github.com/studiometa/js-toolkit/pull/543), [c2749610](https://github.com/studiometa/js-toolkit/commit/c2749610))
- **Base:** fix order of component lifecycle hooks ([#542](https://github.com/studiometa/js-toolkit/issues/542), [#543](https://github.com/studiometa/js-toolkit/pull/543), [b4dfc4d5](https://github.com/studiometa/js-toolkit/commit/b4dfc4d5))
- **useDrag:** prevent drop when not dragging ([#538](https://github.com/studiometa/js-toolkit/issues/538), [#539](https://github.com/studiometa/js-toolkit/pull/539), [63ba2350](https://github.com/studiometa/js-toolkit/commit/63ba2350))
- **useDrag:** fix the delta props on multiple drag actions ([#532](https://github.com/studiometa/js-toolkit/issues/532), [#533](https://github.com/studiometa/js-toolkit/pull/533), [c97a8a51](https://github.com/studiometa/js-toolkit/commit/c97a8a51))
- Fix caching of options property names ([d1822c0](https://github.com/studiometa/js-toolkit/commit/d1822c0))
- Fix triggering of event hook with bubbling events ([#515](https://github.com/studiometa/js-toolkit/issues/515), [#516](https://github.com/studiometa/js-toolkit/pull/516), [016b305](https://github.com/studiometa/js-toolkit/commit/016b305))
- Fix a bug where unexisting methods were called on event dispatch ([#512](https://github.com/studiometa/js-toolkit/pull/512), [fe65d3d](https://github.com/studiometa/js-toolkit/commit/fe65d3d))
- Fix a bug where refs could be undefined ([c11eb49](https://github.com/studiometa/js-toolkit/commit/c11eb49))
- ⚠️ Fix listening to unconfigured events ([#505](https://github.com/studiometa/js-toolkit/pull/505), [a1e8dc9](https://github.com/studiometa/js-toolkit/commit/a1e8dc9))
- Fix component resolution strategy (close [#403](https://github.com/studiometa/js-toolkit/issues/403), [#404](https://github.com/studiometa/js-toolkit/pull/404))

### Changed

- Terminate instances whose root element has been removed from the DOM ([#552](https://github.com/studiometa/js-toolkit/issues/552), [#560](https://github.com/studiometa/js-toolkit/pull/560), [93e5607b](https://github.com/studiometa/js-toolkit/commit/93e5607b))
- Refactor service instances cache handling ([#559](https://github.com/studiometa/js-toolkit/pull/559), [e87dca16](https://github.com/studiometa/js-toolkit/commit/e87dca16))
- Refactor decorators to not override the name config ([#549](https://github.com/studiometa/js-toolkit/issues/549), [#550](https://github.com/studiometa/js-toolkit/pull/550), [6436ef7d](https://github.com/studiometa/js-toolkit/commit/6436ef7d))
- Refactor all exports to be named exports ([#551](https://github.com/studiometa/js-toolkit/pull/551), [2e046016](https://github.com/studiometa/js-toolkit/commit/2e046016))
- ⚠️ **Base:** refactor manager dynamic properties ([#543](https://github.com/studiometa/js-toolkit/pull/543), [926738ee](https://github.com/studiometa/js-toolkit/commit/926738ee))
- **Base:** refactor constructor access ([#543](https://github.com/studiometa/js-toolkit/pull/543), [e445e2f0](https://github.com/studiometa/js-toolkit/commit/e445e2f0))
- Refactor services to classes ([#535](https://github.com/studiometa/js-toolkit/pull/535), [#537](https://github.com/studiometa/js-toolkit/pull/537))
- **withBreakpointObserver:** test breakpoint on attribute change ([#523](https://github.com/studiometa/js-toolkit/pull/523), [bc45db0](https://github.com/studiometa/js-toolkit/commit/bc45db0))
- Refactor ref event listener binding ([#523](https://github.com/studiometa/js-toolkit/pull/523), [5f3fe04](https://github.com/studiometa/js-toolkit/commit/5f3fe04))
- ⚠️ Dispatch custom events on the root element ([#509](https://github.com/studiometa/js-toolkit/pull/509), [3cdc607](https://github.com/studiometa/js-toolkit/commit/3cdc607))
- Convert ref names to camelCase ([#338](https://github.com/studiometa/js-toolkit/issues/338), [#506](https://github.com/studiometa/js-toolkit/pull/506), [1f5dbd9](https://github.com/studiometa/js-toolkit/commit/1f5dbd9))
- Refactor attributes handling with methods ([#494](https://github.com/studiometa/js-toolkit/pull/494), [5c5c3ae](https://github.com/studiometa/js-toolkit/commits/5c5c3ae))
- Migrate tests to Vitest ([#501](https://github.com/studiometa/js-toolkit/pull/501), [70e1b52](https://github.com/studiometa/js-toolkit/commit/70e1b52))
- Make the HTML attributes configurable ([#495](https://github.com/studiometa/js-toolkit/pull/495), [823da97](https://github.com/studiometa/js-toolkit/commit/823da97))
- ⚠️ Refactor event callbacks parameters ([#499](https://github.com/studiometa/js-toolkit/pull/499), [06df6b0](https://github.com/studiometa/js-toolkit/commit/06df6b0))
- ⚠️ Make the lifecycle methods async ([#502](https://github.com/studiometa/js-toolkit/pull/502), [1e0d9ac](https://github.com/studiometa/js-toolkit/commit/1e0d9ac))
- Change behaviour of the `getInstances` helper ([#484](https://github.com/studiometa/js-toolkit/pull/484))
- ⚠️ Enable the `asyncChildren` feature by default ([#427](https://github.com/studiometa/js-toolkit/pull/427))
- ⚠️ Rename the `asyncChildren` feature to `blocking` ([#427](https://github.com/studiometa/js-toolkit/pull/427))
- ⚠️ Rename the static `$factory` method to `$register` and make its single argument optional ([#416](https://github.com/studiometa/js-toolkit/pull/416))
- ⚠️ Refactor definition of breakpoints for the resize service ([#323](https://github.com/studiometa/js-toolkit/pull/323))
- ⚠️ Refactor `focusTrap` for simpler exports ([#406](https://github.com/studiometa/js-toolkit/pull/406))
- Migrate tests from Jest to Bun ([#411](https://github.com/studiometa/js-toolkit/pull/411))
- Refactor the requestAnimationFrame polyfill ([#411](https://github.com/studiometa/js-toolkit/pull/411), [dfd62b6](https://github.com/studiometa/js-toolkit/commit/dfd62b6), [34bb2c5](https://github.com/studiometa/js-toolkit/commit/34bb2c5))
- Improve raf service usage ([#411](https://github.com/studiometa/js-toolkit/pull/411), [352f509](https://github.com/studiometa/js-toolkit/commit/352f509))
- Migrate legacy `pageXOffset` and `pageYOffset` to their equivalent `scrollX` and `scrollY` ([#413](https://github.com/studiometa/js-toolkit/pull/413))
- Update dependencies ([#422](https://github.com/studiometa/js-toolkit/pull/422))
- ⚠️ Change the return value from `scrollTo` from `Promise<number>` to `Promise<{ left: number, top: number }>` ([#418](https://github.com/studiometa/js-toolkit/pull/418))

### Removed

- ⚠️ Remove the `useService` export in favor of the `AbstractService` class ([#535](https://github.com/studiometa/js-toolkit/pull/535))
- ⚠️ Remove the `withVue2` decorator ([#395](https://github.com/studiometa/js-toolkit/pull/395))
- ⚠️ Remove the `vue` dependency ([#395](https://github.com/studiometa/js-toolkit/pull/395))
- ⚠️ Remove CJS files from the package ([#394](https://github.com/studiometa/js-toolkit/pull/394))
- ⚠️ Remove the `loaded` hook ([#412](https://github.com/studiometa/js-toolkit/pull/412))
- Remove unnecessary manager instance type check ([#414](https://github.com/studiometa/js-toolkit/pull/414))
- ⚠️ Remove deprecated methods from the `withScrolledInView` decorator ([#415](https://github.com/studiometa/js-toolkit/pull/415))

## [v3.0.0-beta.4](https://github.com/studiometa/js-toolkit/compare/3.0.0-beta.3..3.0.0-beta.4) (2025-01-15)

### Fixed

- Fix a circular dependency ([#573](https://github.com/studiometa/js-toolkit/pull/573), [93791018](https://github.com/studiometa/js-toolkit/commit/93791018))

## [v3.0.0-beta.3](https://github.com/studiometa/js-toolkit/compare/3.0.0-beta.2..3.0.0-beta.3) (2024-12-04)

### Added

- Add support for `Symbol` as service keys ([#559](https://github.com/studiometa/js-toolkit/pull/559), [7ce96a41](https://github.com/studiometa/js-toolkit/commit/7ce96a41))
- Add a `withMutation` decorator ([#559](https://github.com/studiometa/js-toolkit/pull/559), [fdce27a2](https://github.com/studiometa/js-toolkit/commit/fdce27a2))
- Add a `useMutation` service ([#559](https://github.com/studiometa/js-toolkit/pull/559), [0c804b79](https://github.com/studiometa/js-toolkit/commit/0c804b79))
- Add a `cache` utility function ([#559](https://github.com/studiometa/js-toolkit/pull/559), [b3fe8080](https://github.com/studiometa/js-toolkit/commit/b3fe8080))
- Add a `createElement` function ([#548](https://github.com/studiometa/js-toolkit/pull/548), [a6417f2f](https://github.com/studiometa/js-toolkit/commit/a6417f2f))

### Changed

- Terminate instances whose root element has been removed from the DOM ([#552](https://github.com/studiometa/js-toolkit/issues/552), [#560](https://github.com/studiometa/js-toolkit/pull/560), [93e5607b](https://github.com/studiometa/js-toolkit/commit/93e5607b))
- Refactor service instances cache handling ([#559](https://github.com/studiometa/js-toolkit/pull/559), [e87dca16](https://github.com/studiometa/js-toolkit/commit/e87dca16))
- Refactor decorators to not override the name config ([#549](https://github.com/studiometa/js-toolkit/issues/549), [#550](https://github.com/studiometa/js-toolkit/pull/550), [6436ef7d](https://github.com/studiometa/js-toolkit/commit/6436ef7d))
- Refactor all exports to be named exports ([#551](https://github.com/studiometa/js-toolkit/pull/551), [2e046016](https://github.com/studiometa/js-toolkit/commit/2e046016))

## [v3.0.0-beta.2](https://github.com/studiometa/js-toolkit/compare/3.0.0-beta.1..3.0.0-beta.2) (2024-11-21)

### Added

- **Base:** add a `$config` getter to access the resolved configuration ([#543](https://github.com/studiometa/js-toolkit/pull/543), [e4b0fe4d](https://github.com/studiometa/js-toolkit/commit/e4b0fe4d))

### Fixed

- **Base:** prevent callling the `$mount` method multiple times ([#543](https://github.com/studiometa/js-toolkit/pull/543), [da1fa92a](https://github.com/studiometa/js-toolkit/commit/da1fa92a))
- **Base:** fix `$mount` and `$update` method never resolving ([#542](https://github.com/studiometa/js-toolkit/issues/542), [#543](https://github.com/studiometa/js-toolkit/pull/543), [c2749610](https://github.com/studiometa/js-toolkit/commit/c2749610))
- **Base:** fix order of component lifecycle hooks ([#542](https://github.com/studiometa/js-toolkit/issues/542), [#543](https://github.com/studiometa/js-toolkit/pull/543), [b4dfc4d5](https://github.com/studiometa/js-toolkit/commit/b4dfc4d5))

### Changed

- ⚠️ **Base:** refactor manager dynamic properties ([#543](https://github.com/studiometa/js-toolkit/pull/543), [926738ee](https://github.com/studiometa/js-toolkit/commit/926738ee))
- **Base:** refactor constructor access ([#543](https://github.com/studiometa/js-toolkit/pull/543), [e445e2f0](https://github.com/studiometa/js-toolkit/commit/e445e2f0))
- **loadElement :** add examples on how to use the memo function with the loadElement function ([1bc3363a](https://github.com/studiometa/js-toolkit/commit/1bc3363a))

## [v3.0.0-beta.1](https://github.com/studiometa/js-toolkit/compare/3.0.0-beta.0..3.0.0-beta.1) (2024-11-18)

### Fixed

- Fix importing the services in SSR context ([#540](https://github.com/studiometa/js-toolkit/pull/540), [69c8d2b9](https://github.com/studiometa/js-toolkit/commit/69c8d2b9))

## [v3.0.0-beta.0](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.12..3.0.0-beta.0) (2024-11-16)

### Changed

- Refactor services to classes ([#535](https://github.com/studiometa/js-toolkit/pull/535), [#537](https://github.com/studiometa/js-toolkit/pull/537))

### Fixed

- **useDrag:** prevent drop when not dragging ([#538](https://github.com/studiometa/js-toolkit/issues/538), [#539](https://github.com/studiometa/js-toolkit/pull/539), [63ba2350](https://github.com/studiometa/js-toolkit/commit/63ba2350))

### Removed

- ⚠️ Remove the `useService` export in favor of the `AbstractService` class ([#535](https://github.com/studiometa/js-toolkit/pull/535))

## [v3.0.0-alpha.12](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.11..3.0.0-alpha.12) (2024-11-15)

### Fixed

- **useDrag:** fix the delta props on multiple drag actions ([#532](https://github.com/studiometa/js-toolkit/issues/532), [#533](https://github.com/studiometa/js-toolkit/pull/533), [c97a8a51](https://github.com/studiometa/js-toolkit/commit/c97a8a51))

## [v3.0.0-alpha.11](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.10..3.0.0-alpha.11) (2024-11-12)

### Added

- Add loading helpers ([#520](https://github.com/studiometa/js-toolkit/pull/520), [c52bbab](https://github.com/studiometa/js-toolkit/commit/c52bbab))
- Add support for custom DOM element name to register components ([#514](https://github.com/studiometa/js-toolkit/pull/514), [fe3518a](https://github.com/studiometa/js-toolkit/commit/fe3518a))
- **withResponsiveOptions:** add support for defining responsive options in the decorator ([e6543c4](https://github.com/studiometa/js-toolkit/commit/e6543c4))

### Changed

- **withBreakpointObserver:** test breakpoint on attribute change ([#523](https://github.com/studiometa/js-toolkit/pull/523), [bc45db0](https://github.com/studiometa/js-toolkit/commit/bc45db0))
- Refactor ref event listener binding ([#523](https://github.com/studiometa/js-toolkit/pull/523), [5f3fe04](https://github.com/studiometa/js-toolkit/commit/5f3fe04))
- Update happy-dom dependencies ([#523](https://github.com/studiometa/js-toolkit/pull/523), [2391e4a](https://github.com/studiometa/js-toolkit/commit/2391e4a))

### Fixed

- Fix caching of options property names ([d1822c0](https://github.com/studiometa/js-toolkit/commit/d1822c0))

## [v3.0.0-alpha.10](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.9..3.0.0-alpha.10) (2024-08-27)

### Fixed

- Fix triggering of event hook with bubbling events ([#515](https://github.com/studiometa/js-toolkit/issues/515), [#516](https://github.com/studiometa/js-toolkit/pull/516), [016b305](https://github.com/studiometa/js-toolkit/commit/016b305))

## [v3.0.0-alpha.9](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.8..3.0.0-alpha.9) (2024-08-22)

### Fixed

- Fix a bug where unexisting methods were called on event dispatch ([#512](https://github.com/studiometa/js-toolkit/pull/512), [fe65d3d](https://github.com/studiometa/js-toolkit/commit/fe65d3d))

## [v3.0.0-alpha.8](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.7..3.0.0-alpha.8) (2024-08-21)

### Changed

- ⚠️ Dispatch custom events on the root element ([#509](https://github.com/studiometa/js-toolkit/pull/509), [3cdc607](https://github.com/studiometa/js-toolkit/commit/3cdc607))
- Update NPM dependencies ([6ee2d3f](https://github.com/studiometa/js-toolkit/commit/6ee2d3f))

## [v3.0.0-alpha.7](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.6..3.0.0-alpha.7) (2024-08-06)

### Added

- Add `camelCase`, `pascalCase`, `snakeCase` and `dashCase` functions ([#506](https://github.com/studiometa/js-toolkit/pull/506), [c753a16](https://github.com/studiometa/js-toolkit/commit/c753a16))
- Add a `memo` function as a simpler and smaller `memoize` alternative ([#506](https://github.com/studiometa/js-toolkit/pull/506), [980a0b3](https://github.com/studiometa/js-toolkit/commit/980a0b3))

### Changed

- Convert ref names to camelCase ([#338](https://github.com/studiometa/js-toolkit/issues/338), [#506](https://github.com/studiometa/js-toolkit/pull/506), [1f5dbd9](https://github.com/studiometa/js-toolkit/commit/1f5dbd9))

## [v3.0.0-alpha.6](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.5..3.0.0-alpha.6) (2024-08-02)

### Changed

- Refactor attributes handling with methods ([#494](https://github.com/studiometa/js-toolkit/pull/494), [5c5c3ae](https://github.com/studiometa/js-toolkit/commits/5c5c3ae))
- Migrate tests to Vitest ([#501](https://github.com/studiometa/js-toolkit/pull/501), [70e1b52](https://github.com/studiometa/js-toolkit/commit/70e1b52))
- Make the HTML attributes configurable ([#495](https://github.com/studiometa/js-toolkit/pull/495), [823da97](https://github.com/studiometa/js-toolkit/commit/823da97))
- ⚠️ Refactor event callbacks parameters ([#499](https://github.com/studiometa/js-toolkit/pull/499), [06df6b0](https://github.com/studiometa/js-toolkit/commit/06df6b0))
- ⚠️ Make the lifecycle methods async ([#502](https://github.com/studiometa/js-toolkit/pull/502), [1e0d9ac](https://github.com/studiometa/js-toolkit/commit/1e0d9ac))

### Fixed

- Fix a bug where refs could be undefined ([c11eb49](https://github.com/studiometa/js-toolkit/commit/c11eb49))
- ⚠️ Fix listening to unconfigured events ([#505](https://github.com/studiometa/js-toolkit/pull/505), [a1e8dc9](https://github.com/studiometa/js-toolkit/commit/a1e8dc9))

## [v3.0.0-alpha.5](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.4..3.0.0-alpha.5) (2024-07-16)

### Changed

- Change behaviour of the `getInstances` helper ([#484](https://github.com/studiometa/js-toolkit/pull/484))

## [v3.0.0-alpha.4](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.3..3.0.0-alpha.4) (2024-07-05)

### Added

- Add support for defining an option default value with a function ([#478](https://github.com/studiometa/js-toolkit/pull/478))
- Add shorthand props on the scroll service for easier destructuring ([#432](https://github.com/studiometa/js-toolkit/pull/432))

### Fixed

- Fix code coverage reports ([#474](https://github.com/studiometa/js-toolkit/pull/474))

## [v3.0.0-alpha.3](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.2..3.0.0-alpha.3) (2024-04-17)

### Added

- Add a `getInstances` helper function ([#428](https://github.com/studiometa/js-toolkit/pull/428))

### Changed

- ⚠️ Enable the `asyncChildren` feature by default ([#427](https://github.com/studiometa/js-toolkit/pull/427))
- ⚠️ Rename the `asyncChildren` feature to `blocking` ([#427](https://github.com/studiometa/js-toolkit/pull/427))

## [v3.0.0-alpha.2](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.1..3.0.0-alpha.2) (2024-04-04)

### Added

- Add a `createRange` utility function ([#426](https://github.com/studiometa/js-toolkit/pull/426), [2cb2bac](https://github.com/studiometa/js-toolkit/commit/2cb2bac))

### Fixed

- Fix an import path ([#426](https://github.com/studiometa/js-toolkit/pull/426), [9722d74](https://github.com/studiometa/js-toolkit/commit/9722d74))

## [v3.0.0-alpha.1](https://github.com/studiometa/js-toolkit/compare/3.0.0-alpha.0..3.0.0-alpha.1) (2024-04-04)

### Added

- Add an `easeLinear` function ([#425](https://github.com/studiometa/js-toolkit/pull/425))

### Fixed

- Fix `ease...` tests ([#425](https://github.com/studiometa/js-toolkit/pull/425))

## [v3.0.0-alpha.0](https://github.com/studiometa/js-toolkit/compare/2.12.0..3.0.0-alpha.0) (2024-04-03)

### Added

- Add support for defining breakpoints when using the resize service ([#323](https://github.com/studiometa/js-toolkit/pull/323))
- Add `randomInt` and `randomItem` utility functions ([#398](https://github.com/studiometa/js-toolkit/pull/398))
- Add `isNull` and `isEmpty` utility functions ([#320](https://github.com/studiometa/js-toolkit/pull/320))
- Add an `isEmptyString` utility function ([9f8a9f5](https://github.com/studiometa/js-toolkit/commit/9f8a9f5), [9be5528](https://github.com/studiometa/js-toolkit/commit/9be5528))
- Add support for a `smooth` option for `tween` and `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for a `delay` option for `tween` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for a `stagger` option for `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for `duration` and `stagger` options as functions for `animate` ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add a `mean` utility function ([#419](https://github.com/studiometa/js-toolkit/pull/419))
- Add support for custom duration and easing function for `scrollTo` ([#418](https://github.com/studiometa/js-toolkit/pull/418))

### Fixed

- Fix component resolution strategy (close [#403](https://github.com/studiometa/js-toolkit/issues/403), [#404](https://github.com/studiometa/js-toolkit/pull/404))

### Changed

- ⚠️ Rename the static `$factory` method to `$register` and make its single argument optional ([#416](https://github.com/studiometa/js-toolkit/pull/416))
- ⚠️ Refactor definition of breakpoints for the resize service ([#323](https://github.com/studiometa/js-toolkit/pull/323))
- ⚠️ Refactor `focusTrap` for simpler exports ([#406](https://github.com/studiometa/js-toolkit/pull/406))
- Migrate tests from Jest to Bun ([#411](https://github.com/studiometa/js-toolkit/pull/411))
- Refactor the requestAnimationFrame polyfill ([#411](https://github.com/studiometa/js-toolkit/pull/411), [dfd62b6](https://github.com/studiometa/js-toolkit/commit/dfd62b6), [34bb2c5](https://github.com/studiometa/js-toolkit/commit/34bb2c5))
- Improve raf service usage ([#411](https://github.com/studiometa/js-toolkit/pull/411), [352f509](https://github.com/studiometa/js-toolkit/commit/352f509))
- Migrate legacy `pageXOffset` and `pageYOffset` to their equivalent `scrollX` and `scrollY` ([#413](https://github.com/studiometa/js-toolkit/pull/413))
- Update dependencies ([#422](https://github.com/studiometa/js-toolkit/pull/422))
- ⚠️ Change the return value from `scrollTo` from `Promise<number>` to `Promise<{ left: number, top: number }>` ([#418](https://github.com/studiometa/js-toolkit/pull/418))

### Removed

- ⚠️ Remove the `withVue2` decorator ([#395](https://github.com/studiometa/js-toolkit/pull/395))
- ⚠️ Remove the `vue` dependency ([#395](https://github.com/studiometa/js-toolkit/pull/395))
- ⚠️ Remove CJS files from the package ([#394](https://github.com/studiometa/js-toolkit/pull/394))
- ⚠️ Remove the `loaded` hook ([#412](https://github.com/studiometa/js-toolkit/pull/412))
- Remove unnecessary manager instance type check ([#414](https://github.com/studiometa/js-toolkit/pull/414))
- ⚠️ Remove deprecated methods from the `withScrolledInView` decorator ([#415](https://github.com/studiometa/js-toolkit/pull/415))

## [v2.12.0](https://github.com/studiometa/js-toolkit/compare/2.11.2..2.12.0) (2023-12-01)

### Added

- Add `startsWith` and `endsWith` utils ([#389](https://github.com/studiometa/js-toolkit/pull/389))

### Changed

- Improve performance by migrating from `forEach` to `for…of` for loops ([#391](https://github.com/studiometa/js-toolkit/pull/391))
- Update NPM dependencies ([#392](https://github.com/studiometa/js-toolkit/pull/392))

## [v2.11.2](https://github.com/studiometa/js-toolkit/compare/2.11.1..2.11.2) (2023-07-13)

### Fixed

- Fix packages version ([ee0db8b](https://github.com/studiometa/js-toolkit/commit/ee0db8bf5e2faf99f8d932b4bacf8ade1324a5f6))

## [v2.11.1](https://github.com/studiometa/js-toolkit/compare/2.11.0..2.11.1) (2023-07-13)

### Changed

- Update `package-lock.json` ([0eac343](https://github.com/studiometa/js-toolkit/commit/0eac3438fedcd72a3500fdfc14494dc07ef93f46))
- Bump node version in CI ([8100481](https://github.com/studiometa/js-toolkit/commit/8100481cac3e44cf7533964a8a3fb82786f788e5))

## [v2.11.0](https://github.com/studiometa/js-toolkit/compare/2.10.3..2.11.0) (2023-07-13)

### Added

- **usePointer:** add support for props relative to an element ([#377](https://github.com/studiometa/js-toolkit/pull/377))
- Add a `withRelativePointer` decorator ([#377](https://github.com/studiometa/js-toolkit/pull/377))

### Fixed

- Fix refs name normalization when used with prefix ([#361](https://github.com/studiometa/js-toolkit/pull/361))

### Changed

- Update dependencies ([#378](https://github.com/studiometa/js-toolkit/pull/378))

## [v2.10.3](https://github.com/studiometa/js-toolkit/compare/2.10.2..2.10.3) (2023-05-17)

### Changed

- Loosen the Vue version constraint ([da22e8a](https://github.com/studiometa/js-toolkit/commit/da22e8a))

## [v2.10.2](https://github.com/studiometa/js-toolkit/compare/2.10.1..2.10.2) (2023-04-19)

### Fixed

- Fix missing extension throwing error in ESM ([3c08d58](https://github.com/studiometa/js-toolkit/commit/3c08d58))

## [v2.10.1](https://github.com/studiometa/js-toolkit/compare/2.10.0..2.10.1) (2023-04-19)

### Fixed

- Fix missing extension throwing error in ESM ([055bde4](https://github.com/studiometa/js-toolkit/commit/055bde4))

## [v2.10.0](https://github.com/studiometa/js-toolkit/compare/2.9.1..2.10.0) (2023-04-17)

### Added

- Add an `importOnMediaQuery` helper function to import a component based on a provided media query ([#313](https://github.com/studiometa/js-toolkit/pull/313))
- Add an `importWhenPrefersMotion` helper function to import a component when the user accepts motion ([#313](https://github.com/studiometa/js-toolkit/pull/313))
- Add a `withMountOnMediaQuery` decorator that mounts a component based on a provided media query ([#313](https://github.com/studiometa/js-toolkit/pull/313))
- Add a `withMountWhenPrefersMotion` decorator that mounts a component when the user accepts motion ([#313](https://github.com/studiometa/js-toolkit/pull/313))

### Fixed

- **easeInExpo**: fix the expo easing functions never reaching 0 or 1 ([#353](https://github.com/studiometa/js-toolkit/pull/353))
- Fix doc layout being broken on some pages ([3c88cbc](https://github.com/studiometa/js-toolkit/commit/3c88cbc))

### Changed

- Use VitePress native local search ([84d3e44](https://github.com/studiometa/js-toolkit/commit/84d3e44))
- Change Vue from a dev to a peer dependency ([ecffe63](https://github.com/studiometa/js-toolkit/commit/ecffe63))
- Update NPM dependencies ([#355](https://github.com/studiometa/js-toolkit/pull/355), [#358](https://github.com/studiometa/js-toolkit/pull/358), [5701a4c](https://github.com/studiometa/js-toolkit/commit/5701a4c), [d0bfa0c](https://github.com/studiometa/js-toolkit/commit/d0bfa0c))

## [v2.9.1](https://github.com/studiometa/js-toolkit/compare/2.9.0..2.9.1) (2023-02-08)

### Fixed

- **useDrag:** listen for drop events on the window instead of the target element ([#348](https://github.com/studiometa/js-toolkit/pull/348))
- **getInstanceFromElement:** fix getting an instance from a falsy element ([#349](https://github.com/studiometa/js-toolkit/pull/349))
- **withScrolledInView:** fix division by 0 resulting in `NaN` progress value ([#350](https://github.com/studiometa/js-toolkit/pull/350))

### Changed

- **createApp**: improve timing of app instanciation when using the `asyncChildren` feature ([#351](https://github.com/studiometa/js-toolkit/pull/351))

## [v2.9.0](https://github.com/studiometa/js-toolkit/compare/2.8.0..2.9.0) (2023-01-28)

### Added

- Add a `SmartQueue` utility class ([f179d8b](https://github.com/studiometa/js-toolkit/commit/f179d8b))
- Add a `wait` utility function ([7c9d038](https://github.com/studiometa/js-toolkit/commit/7c9d038))
- **Base:** add a `$warn()` helper ([#335](https://github.com/studiometa/js-toolkit/pull/335))
- **Queue:** add support for promises for easier task orchestration ([#341](https://github.com/studiometa/js-toolkit/pull/341))

### Fixed

- **Base:** fix and improve the async children feature ([#328](https://github.com/studiometa/js-toolkit/pull/328), [79f295f](https://github.com/studiometa/js-toolkit/commit/79f295f))
- **withScrolledInView:** fix props sometimes not being defined ([#343](https://github.com/studiometa/js-toolkit/pull/343))

### Changed

- Improve the `nextTick` utility function ([ca35e6b](https://github.com/studiometa/js-toolkit/commit/ca35e6b))

## [v2.8.0](https://github.com/studiometa/js-toolkit/compare/2.7.0..2.8.0) (2023-01-19)

### Added

- **Base:**
  - add support for multiple component declaration in data-component attributes ([#330](https://github.com/studiometa/js-toolkit/pull/330))
  - add support for refs with prefix ([#339](https://github.com/studiometa/js-toolkit/pull/339))
- **withScrolledInView:** add support for defining offsets ([#321](https://github.com/studiometa/js-toolkit/pull/321))
- **animate:** add support for animating CSS Custom Properties ([#332](https://github.com/studiometa/js-toolkit/pull/332))

### Fixed

- **isNumber:** fix `NaN` values being considered as numbers ([deccdd1](https://github.com/studiometa/js-toolkit/commit/deccdd1))
- **getOffsetSizes:** fix a bug where the width was used instead of the height ([c95885b](https://github.com/studiometa/js-toolkit/commit/c95885b))

## [v2.7.0](https://github.com/studiometa/js-toolkit/compare/2.6.5..2.7.0) (2022-12-02)

### Added

- Add support for feature flags ([dbb865a](https://github.com/studiometa/js-toolkit/commit/dbb865a))
- Add an `AsyncChildrenManager` to improve performance of initial app creation ([#309](https://github.com/studiometa/js-toolkit/pull/309))

```js
createApp(App, { features: { asyncChildren: true } });
```

### Changed

- Migrate remaining JS files to TypeScript ([#310](https://github.com/studiometa/js-toolkit/pull/310))

## [v2.6.5](https://github.com/studiometa/js-toolkit/compare/2.6.4...2.6.5) (2022-11-30)

### Fixed

- Fix tween never triggering the `onFinish` callback ([5f4632b](https://github.com/studiometa/js-toolkit/commit/5f4632b))

### Changed

- Release notes are now kept in a [CHANGELOG.md](https://github.com/studiometa/js-toolkit/blob/develop/CHANGELOG.md) file

## v2.6.4 (2022-11-02)

### Fixed

- **service(drag):** fix drag service on chrome when using touch by adding touchend event (#306)

## v2.6.3 (2022-10-15)

### Fixed

- Fix types (#305, 0b0137e)

## v2.6.2 (2022-10-15)

### Fixed

- Fix return function of the `useRaf` service not executing (#304, 22d92d7)

### Changed

- Update NPM dependencies (#304, dbbd1a9)

## v2.6.1 (2022-09-29)

### Fixed

- **addClass, removeClass, toggleClass:** fix a bug where empty classes could be used (#298, fix ##283)

### Changed

- Ship ESNext JavaScript (#296)
- Add sourcemaps (#296)

## v2.6.0 (2022-09-20)

### Added

- Add support for multiple target for the following utilities (#282):
  - `transition`
  - `animate`
  - `transform`
  - `addStyle`
  - `removeStyle`
  - `addClass`
  - `removeClass`
  - `toggleClass`

## v2.5.0 (2022-09-13)

### Added

- Add support for `onDocument…` and `onWindow…` hook methods (#265)
- Add a `getClosestParent` helper (#260)

### Fixed

- Fix drag service with touch events (#290)
- Limit drag service to left-click (#263)

## v2.4.7 (2022-09-12)

### Fixed

- Fix exports definition (d4efde9)

## v2.4.6 (2022-09-05)

### Fixed

- Fix a recursive type definition (90fdf96, #280)
- Fix a bug where refs could be undefined (#279, fixes #278)

## v2.4.5 (2022-09-05)

### Fixed

- Fix release GitHub Action (20998cf)

## v2.4.4 (2022-09-05)

### Changed

- Improve types (#275, closes #273)

## v2.4.3 (2022-08-19)

### Changed

- Improve new types introduced in v2.4.2 (1df4452)

## v2.4.2 (2022-08-18)

### Fixed

- **withScrolledInView**
  - Use damping on the current value instead of the progress (dd51924, #270)
  - Fix a bug where damped values were not updated on destroy (ba93c1b, #270)
- **transition**
  - Fix transition utility waiting too long between updates (74db79a)

### Changed

- **Types**
  - Improve types definition for components (#271)
  - Add service props types to the main entrypoint (23b6fe2)
- Update NPM dependencies (1e5fdfa, f6b0e52)

## v2.4.1 (2022-07-18)

### Fixed

- Fix docs title (b4709e2)

## v2.4.0 (2022-07-18)

### Added

- Add a `getDirectChildren(parentInstance, parentName, childrenName)` helper function (#253, c89e123)
- Add a `isDirectChild(parentInstance, parentName, childInstance, childName)` helper function (#253, 04693b0)

### Fixed

- Revert "Change build target to ES2022" (c51f580)

## v2.3.0 (2022-07-14)

### Added

- Add a `tween` utility function (#249)
- Add support for native event methods on child components (fix #248, #247, 3b6026d)
- Add `is...` utility functions: `isObject`, `isBoolean`, `isString`, `isNumber`, `isArray` and `hasWindow` (#247)
- Add an export of the `isDev` constant (#247)

### Changed

- Limit errors and warnings to dev environements (presence of a `__DEV__` global var) (#247)
- Refactor `is...` and `has...` test functions (#247)
- Change build target to ES2022 (fa4ebd6)

### Fixed

- Add missing support for access to the `event.detail` data when working with CustomEvent with the event hooks (#250)
- Only bind event methods to the root element for defined or native events (#247, 0e202c4)

## v2.2.3 (2022-06-23)

### Changed

- Refactor services (#244)
- Export `noop`, `noopValue` and `useService` internal functions (#244)
- Reduce log messages lengths (#244, 8492038)

## v2.2.2 (2022-06-14)

### Fixed

- Fix usage of the package server-side (#240, 88fa448)
- Fix a circular type reference (#240, cf487e8)

### Documentation

- Add example on how to pass a component option as a prop `withVue2` decorator (#238)

## v2.2.1 (2022-06-13)

### Fixed

- Fix `ease` export to contain only easing functions (#239, d6720f9)

## v2.2.0 (2022-05-26)

### Added

- Add a `useScheduler` utility function to create schedulers (#232)
- Add a `domScheduler` utility scheduler object to group read and write DOM interactions (#232)
- Add support for scheduled actions for the `useRaf` service by returning a function inside callbacks (#232)

### Changed

- Improve performance of the animate function (#232)
- Improve `EventsManager` performance by caching function results (#235)

## v2.1.0 (2022-05-16)

### Added

- Add a `withResponsiveOptions` decorator (#225)
- Add an `animate(el, keyframes[, options])` utility function (#230)
- Add a `transform(el, props)` utility function (#230)
- Add a before-mounted internal event (#230)

### Fixed

- Fix overriding methods with the `withScrolledInView` decorator (#230)

## v2.0.1 (2022-04-07)

### Fixed

- Fix usage of the scroll service props (8d34ecf)
- Fix transition failing to add the active classes (63f4476)

### Changed

- Allow overriding options with the `withFreezedOptions` decorator (f1fd094)

## v2.0.0 (2022-04-01)

### Added

- Add support for accessing registered services' props (#220)
- Add a `getInstanceFromElement` helper (4b034a0)

### Changed

- Update dependencies (#221, 88a36a7, 17690cd, 1672157, 818ad6d)

## v2.0.0-rc.2 (2022-03-22)

### Fixed

- Add support for `vueConfig` as getter (#190, #217, ebfa90d)
- Allow configuration of the freezed options (#217, a01daf3)
- Fix release of RC version with the next tag (#217, 4a459a5)

## v1.7.4 (2022-03-22)

### Fixed

- Override deployment of `2.0.0-rc.1` to the latest tag on NPM

## v2.0.0-rc.1 (2022-03-21)

### Added

- Add a `withFreezedOptions` decorator to make the `$options` property read-only (#215)
- Add support for control over `Array` and `Object` options mergeability (#214)

## v2.0.0-beta.18 (2022-02-24)

### Added

- Add support for multiple instance on a single HTML element (#206)
- Add support for optional root element for the `createApp` helper (4bee699)
- Add `nextTick` schedule utility function (#207)
- Add `nextMicrotask` schedule utility function (#207)
- Add exports for the class and style utility functions (#208)
- Add support for array of classes for the transition function object parameter (#208)

### Changed

- `nextFrame` waits only for one frame instead of chaining two `requestAnimationFrame` calls (#207)
- Improve types of the `transition` function (#208)

## v2.0.0-beta.17 (2022-02-15)

### Fixed

- **Services (drag):** remove a forbidden `preventDefault()` call (the event is passive) (a275700)

## v2.0.0-beta.16 (2022-02-14)

### Fixed

- Fix links and images usage in drag element (5c42eb5, #203)

### Added

- Add the `dragTreshold` option to the `useDrag` service (da7c20b, #203)

## v2.0.0-beta.15 (2022-01-24)

### Changed

- Allow usage of the `withIntersectionObserver` decorator without defining the intersected method (#197)

### Fixed

- Remove the obsolete `@babel/runtime` dependency (d814c38)
- Lower the build target to es2019 (4032a5e)

## v2.0.0-beta.14 (2022-01-21)

### Fixed

- Fix CJS build (c7c7d46)

## v2.0.0-beta.13 (2022-01-21)

### Fixed

- Fix extensions of built files in CJS format (56a6ee5)

## v2.0.0-beta.12 (2022-01-21)

### Added

- Add support for CommonJS usage (#193)

### Changed

- Improve docs (#168)

### Fixed

- Add a missing export (213f4ce)

## v2.0.0-beta.11 (2022-01-20)

### Fixed

- Fix the calculation of the scroll target offsets (1e072a1)

## v2.0.0-beta.10 (2022-01-14)

### Added

- Add a search bar to the doc with `vue-kbar` (#188)

## v2.0.0-beta.9 (2022-01-13)

### Added

- Add easing functions (#184)

### Fixed

- Add support for custom `IntersectionObserver` options for the `withScrolledInView` decorator (#185)
- Add missing doc for decorators
- Fix a bug where refs could be undefined (#183, #186, 9e891bf)
- Add a missing event definition (#183, #186, fc8ef57)

## v2.0.0-beta.8 (2022-01-10)

### Fixed

- Fix types (b28a39e)

## v2.0.0-beta.7 (2022-01-10)

### Changed

- Improve `withScrolledInView` decorator performance (#180)

## v2.0.0-beta.6 (2022-01-08)

### Changed

- Improve services performances (#176)
- Breaking: Events emitted by a component must be configured (#178)

```diff
  class Foo extends Base {
    static config = {
      name: 'Foo',
+     emits: ['open', 'close'],
    };

    open() {
      this.$emit('open');
    }

    close() {
      this.$emit('close);
    }
  }
```

- Update NPM dependencies (#177)

### Removed

- Breaking: Remove `get:...` events to alter `$refs`, `$options`, `$services` and `$children` getters (4e29610)
  The getters should be overwritten in child classes to alter their value:

```js
class Foo extends Base {
  static config = {
    name: 'Foo',
  };

  get $refs() {
    const $refs = super.$refs;
    $refs.myCustomRef = document.querySelector('.my-custom-ref');
    return $refs;
  }
}
```

## v2.0.0-beta.5 (2021-12-13)

### Fixed

- Fix the `scrollTo` utility calculations (8c03043)

### Changed

- Update NPM dependencies (#171)

## v2.0.0-beta.4 (2021-11-23)

### Fixed

- Bump version number in `package.json` files (b25cd3f)

## v2.0.0-beta.3 (2021-11-23)

### Fixed

- Fix changelog generation in release action (8226d9a)

### Changed

- Improve GitHub actions performances (746c4d4)

## v2.0.0-beta.2 (2021-11-23)

### Fixed

- Fix release action (f8895e7)

## v2.0.0-beta.1 (2021-11-22)

### Added

- **Doc:** Add a migration guide from v1 to v2 (#164)

### Fixed

- **Doc:** Fix a broken link (#163)

## v2.0.0-beta.0 (2021-11-16)

### Changed

- Breaking: Refs are searched from the ones defined in the config only

```html
<div data-component="Foo">
  <div data-ref="defined"></div>
  <div data-ref="undefined"></div>
</div>

<script>
  class Foo extends Base {
    static config = {
      name: 'Foo',
      refs: ['defined'],
    };

    mounted() {
      console.log(this.$refs); // Before: { defined: HTMLElement, undefined: HTMLElement }
      console.log(this.$refs); // After: { defined: HTMLElement }
    }
  }
</script>
```

- Breaking: Refs are no longer resolved to the element's attached Base instance if it exists

```html
<div data-component="Foo">
  <div data-ref="bar" data-component="Bar"></div>
</div>

<script>
  class Bar extends Base {
    static config = { name: 'Bar' };
  }

  class Foo extends Base {
    static config = {
      name: 'Foo',
      refs: ['bar'],
      components: { Bar },
    };

    mounted() {
      console.log(this.$refs); // Before: { bar: Bar }
      console.log(this.$refs); // After: { bar: HTMLElement }
    }
  }
</script>
```

- Breaking: Refs are only resolved when the component is mounted (#137)
- Breaking: Children components are only resolved when the component is mounted (#137)
- Improve typings (2642ab5, #137)
- Improve `Accordion` component tests (08bc1f2, #137)
- Breaking: remove the autobind of all methods (21d24e3, #137)
- Breaking: change build target to browsers supporting ESM (359cd84, #137)
- Breaking: Replace default export with named export (3a0a22c, #137)
- Breaking: Refactor `OptionsManager` to not update the DOM when setting `Array` or `Object` options (56ffe0b, #137)
- Improve `withBreakpointManager` decorator (633d2c5, #137)
- Refactor `EventsManager` to use `EventListener` objects (8c0644c, #137)
- Refactor the debug method (977b5d3, #137)
- Replace private properties by public properties prefixed by `__` (5d0d064, #137)
- Breaking: Refactor the config and options management (7556c2f, #137)
- Breaking: Refactor the events' management (b37bc9c, #137)
- Refactor the `Service` abstract class (b0eeb1e, #137)
- Refactor child components management (05f9040, #137)
- Breaking: Flatten the exports of the `@studiometa/js-toolkit/utils` path (#154)
- Breaking: Rename the `push` and `replace` function from the history utils to `historyPush` and `historyReplace` (#154)

### Added

- Add a `memoize(fn)` utility (cb6848d, db6bb74, b62deb8, #137)
- Add helpers exports to the main entry point (0e7407b, #137)
- Add support for negated boolean options with `data-option-no-...` (#143)
- Add a `withVue2` decorator (#148)
- Add a `withScrolledInView` decorator (#156)
- Add a `scrollTo` utility (#135)

### Removed

- Breaking: remove legacy helpers (bbbd9cc, #137)
- Breaking: Remove the `$once()` method (aee1acc, #137)
- Breaking: Remove the full build (13af657, #137)
- Breaking: Delete an obsolete folder level (3aeebb8, #137)
- Breaking: Remove the legacy options management (d9806a1, #137)
- Remove an obsolete import/export (02a1979, #137)
- Breaking: Remove refs resolution to component instance (131c20d, #137)

### Fixed

- Fix a bug where the `withBreakpointManager` was mixing its child instances (8875db6, #137)
- Fix a bug where the resize event was triggered by an infinite loop (9006fc2, #137)
