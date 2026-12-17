### Fixed

- Mount the components of an eager lazy entry in the background lane, one task per element, like any eager component, instead of in the continuation of its import: modules that resolve together, such as preloaded chunks, no longer mount all their components in one long task
- Scan the document once per `registerManifest()` or `registerComponents()` call instead of once per name, so registering a manifest built from a glob no longer walks the page once per entry in the caller's task
