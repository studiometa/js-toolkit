### Added

- **eslint-plugin:** the `v4` config fixes more v3 code with `--fix`: `this.$services.enable('ticked')` and `.disable('ticked')`, a bare `this.$update();`, literal object and array option defaults, and `this.destroyed()` calls
- **eslint-plugin:** the `v4` config suggests a replacement for `$children.Foo`, `$terminate()`, `terminated()` and `$log()`, whose v4 counterpart can give another result; apply them in the editor or with `oxlint --fix-suggestions`
- **eslint-plugin:** add the `no-removed-imports` rule to the `v4` config: it reports the imports of `createApp`, `withExtraConfig`, `withGroup`, and the `withMount*` and `import*` helpers that v4 removed
- **eslint-plugin:** add the `emit-single-payload` rule to the `v4` config: it reports `this.$emit()` with several payloads, or with a literal which is not an object

### Fixed

- **eslint-plugin:** `no-destroy-lifecycle` no longer declares `unmounted()` twice when it fixes a class which already has both hooks
