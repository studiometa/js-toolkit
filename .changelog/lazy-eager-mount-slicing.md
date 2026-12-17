### Added

- `registerComponent()`, `registerComponents()` and `registerManifest()` return a promise that resolves when the call's own work has settled: the document query, the reconciliation of each element found and the eager mounts of the call's names, eager lazy entries included (their import, registration and mount); it does not wait for conditional mount strategies, other registration calls or elements inserted later, and it never rejects — failures are still reported as diagnostics

### Changed

- `registerComponent()`, `registerComponents()` and `registerManifest()` no longer reconcile the page in the caller's task: they register their names and return, then find the matching elements and reconcile each one in its own background task, so registering many components over a large page no longer blocks the main thread; wait with `whenDOMSettled()` for the instances to exist

### Fixed

- Mount the components of an eager lazy entry in the background lane, one task per element, like any eager component, instead of in the continuation of its import: modules that resolve together, such as preloaded chunks, no longer mount all their components in one long task
- Scan the document once per `registerManifest()` or `registerComponents()` call instead of once per name, so registering a manifest built from a glob no longer walks the page once per entry
- Register the class of a lazy module in a background task of its own once it lands, instead of in the continuation of its import: modules that resolve together, such as preloaded chunks, no longer register their families, option attributes and scans in one long task
- Read the active breakpoint once per reconciliation batch instead of once per element: inserting many components, or crossing a breakpoint over them, no longer asks the breakpoint service again for each of them
- Ignore a lazy module that lands after `resetRegistry()`, instead of registering it in the new registry
