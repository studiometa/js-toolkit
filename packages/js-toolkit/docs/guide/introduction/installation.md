# Installation

```bash
npm install @studiometa/js-toolkit
```

::: tip Coming from 3.x
4.0 is a breaking major: read [the migration guide](/guide/migration/v3-to-v4.html) before you upgrade. To stay on 3.x, install `@studiometa/js-toolkit@3` and read [the 3.x documentation](https://js-toolkit-v3.studiometa.dev).
:::

## Importing

The root barrel carries everything a page normally needs:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"e758326ba00abde243c78e6daa032f3a35c7f1d07885b8fb902464d586b64936","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8ABmbTAty6YF4pBgKXYrTIAGEwjZItFGIjwii0PC/HBEA4YIiwK1SG1brZuHjDJZYVIiBB2FAzBZwnZIdDYXd0ciogwqC43HgAErsuGkXjMUIYnnixS8JoiSxkXZQIHMamsDAUXirKK8ACObRghu13l4cH4zAhEEBJpg5hgS0V0REsEEM2OKVtljlEJ1vAARjccilNCCVUJIni/RbWKw2e1SESAzBAbYfJaMPbHdLYWz+BF+OwllB4rwvD4sJpqao2XB6iQRAWfKtczHWAByRsAdwhXdsOV4Vzg9sUMBVgBQCW1mi1gLUwG74PMFoucNDgmUqv3z3ZiywQEFoESWlVWGx2RuA8zy3hgNXwXiT483wJkNnlGC3OClwmdNcRNhmmgpDMDQML3jMPiQPYzBdswTRjvE5jmOWN53pK96AlWU6KjsY6hGAgLsCkWocDkzamsc0ygjAna8AABgAJAydEbra5h0QAkgAcgAytIACCXHwgAojxLGWEMvBkSETS8FgbT+hwcDeCI8oOjaYZkHiEpwApbr+LwXb4OwlxyPQcRHuY+ZStEhlNIu8jAfhhGek+qa4Ye2oQGyt6KoZ+6sCqEA6qQXY0myMKiuYmlinRmmEZEUAsZRNDMEFNr5rGDIenZqxTr5Piycc3ikPBJZJKk6SZNkeRUAURS4mUlQ1HUDRNC07SdN0vT9IMwwlFCkVARgA0ipySIRDy8QFJYrDjJMIDTLMiAAIwAKyLMsqxICtADsWwzLsDAeINHIIhNmJONk7znCAlzXLcZA7WtjwLfmsB4Ketj2MA+JaqdopcpNtmPECWHtgAAq0HRdIqyQVNUtT1I0aDtgA3E4cPMEgoCxES4J4JUICPI8QA=="}
import { Base, registerComponent } from '@studiometa/js-toolkit';
```

Utilities live on `/utils`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"7070ec6349867bc2a1b06e7152793423c378cbfd3a3cf4c7456eaa290f6388c7","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvEa2YBbLIyJtBMRLzCC5AIzIVec9mHWadeg81omtu0t2tnSAHTDsFEUmmmyFlEFAgRBEQQAGEfLF5mXmVWVV4jKN4Ac3YSKVJmMGSYADo/NGZk4ORkEA4wAGs/fDQ0LDhEAHomgCs4AFo0CAhWSvY0XLg0QSgJORhC3NgiJsFxVjgmuWY0fFzauVYAYhl5LBAAXUOqYeZPJABOKlYYbLWkAFYqQtIchhC93xujXEQABioInw52YYjIVwAvhR0Ng/gRiBCXnQPiAWBwuHwhKJxJJeFB9oxXu8AGoqNQaGzmESCUikO5oMlxCmmWz6fhg7qkBxs3gwWQNGBQHnmLD0kTsOASMAAfhFdnlLjcWA8XgJ338gWCIAASpNaVI1jANCjeOIJh1tFwhfj9jbYvEslBeHAwMxIgB3Ab4RIAAzFMAlUskvvyLyKJTKFWqVFq9UaLXaXR6fQGQxGYwgEymMzmCyWcgguLAGzQW226oOx1Orw+AEYAGw3O7JB6IAAs4bekzwlb8FT+gJAwNB4PIiEbkJOw+g8OVqt4wG8+30ld4kIEpCzvAA5AABYajcaTZhtTrdXr9NB59iLHcAbj82eYSFAKLuwbAeHaIEhkKAA=="}
import { clamp, damp } from '@studiometa/js-toolkit/utils';
```

Test helpers live on `/test`:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"bed011f8d337b03e1953da786de393a2f4346c5ec180b0f4533e15bfd01d7750","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvALYRhaRvjTTWiXnDSl2YAObc1ABVIRp7ODAA8ACQAqAWQAyAUVYxpMMGgB8AHTDtpLAhSNBk5T0oQKAgRBEQQACUPWFIZZlIAa0EsXm00CF5mXgB3UmYsHFSAAyh2IiqKQork3ND83jR8GF5okUF3T0KwKBLmdlD+YL9O7pETILAPNDhcsDh2WFaOgoAjbtl5GBHmYfUYNDRXKAA6Pz8bLt5Sc8FSRZGYVwHQsw7H0vKlUaixIqRmaUy2QA5CsIMUpMYIGg1ONcitmH4NMwdq5ePgTlBcZNqgBHQRkDAAZU+MDEwUY3CqvBEbFY6NOqIyMBgWHRAjKOm+vAg/DOoLYmPYOO0OhWxWCGRl114SWYInwAmCvCq1347FIGhcbiWAGF8OxWFAmcUulJwXNApIljDhfC/DShb8bcw2o8aBpeIsjnBbmA/FUI8s/HM1qFEaEALyFYpjUIHTyMKEWWpEHo+5gAWgdCyWCZ8IBN4RopHLXgsAHoc14odwANzRyQB5BzQ6kAC6vCTOnOAElYycRPALJXe15MzPPGQoY1423wxHIliQkgAJxUVy6TpIACsVDQ6WHDHi6YY++0uEQAAYqOr0mrq7uAL4UdDYB8EYgyEiGh6CYNhOB4ARhDECQpHMC5XAZQxjFMcwLCICANl8fxHRCM4ENwKhejiEAAHVU14eQLV4GBQQwXgcGGGUwnkIYPjo9R1SOQQrhKLQaDxLheFYAkjlDe5HjAfo9gNQpnkDJE5J2cYylIeiCTk7pIFCHRyTgOBsSJFC/m6ORlg2GBlQAQQ7R1FkGG8Vn4YyiiqOxBHPcRJAAeR2cxSFBJkWVYVgdjVDJGhtdh1RM3gdmMYp/L8WAOFBWEpHGWF4U4rooB47oyhmMF8SkSRYtMERjHPOAMj+H0mkY2ARhmd0viWVtYvlTJYuLJ1BhmKQyRgPS0R6Mp7xGHZ6PBOAuLy1xUm0PwRMWYVSBSRoNKKFb9mYeihvJVZ2nBRZ6GFRZlUpApFnGLpUnxVhRTMd1IEEHQNTYJ01CKML5KqG0PBHQkYAZIKTieeAIFYEg4pgYlunBCA/LIUFBJWWiPD8Z4ghCI5Yo9JZNtOH70gRgIyGZcHnjQV4pD2NBim5O15WEk54GVAAxOoYCx8IoFhUVy1cX1ugxwZWAgCAchpt5GgGsaxjtR5Zty/KaxAZlANSIob2mfFQhZWbmFgFY8gKdULSgZ4wEabQACtaS8tY2N4AARby7D48Z2buMAHl+X5wS0d62kl1hNVSct7XmPqfhWbIXcyr3/U0nonXLZURzQPxA/+YxdG2KGI8KDoyjWcZYJdFosQEwAUAjObo/GAAABDgwFqvwU3GDmpjAT8/GuTdz23RAAEYADZ9w8HQj0QSfqAvc48Hgy5CJANuH2fEBXzKMQgLH8fPz7F9oH/AIcdCYAWM8RoV9xT9+RMXgoWbjRBFqExzmYes7bgAt8ihoqNA9Z/RoChK2SI7hzxIFAHQGg5dJB4F/iAT8n4gA"}
import { mount, settle } from '@studiometa/js-toolkit/test';
```

### One subpath per export

Every public export also has a subpath of its own — 197 of them. The barrel is convenient; the subpath is precise:

```js twoslash
// @twoslash-cache: {"v":1,"hash":"927af6dca86d2630abb2ccaa0581588f6c37b88d0a3950bef59a36e86a8db688","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIBjVlzi8AQlxgAeACq86NMFBHi4MAAqkIWEQF4xEjVrgA+ADph2AWywRSafasogoEfgkQhp+GAKFwRMCSkGAIQ1hBgMGD28lFKAHROaMwA5u7IyCAcYADWTvhoaNqIAPQlAFZwALRoEBCsOexo8XBoAK5Q7GEwyfGwRCXMWOwlIAC6Y1StzHZIAJxUrFEpaPhIACxUyaQpPXgquIvskUgADFT8+DPM/DTkiHMAvhTo2LgehEFJ8kxsnDy8ABmbTAty6YF4bVUAGV+JpWKxGNtdmgAPyIXiw+GsaQzFHcDHQshEdj8KRY+qsQzaMwWcJ2SEwuGUpwuNx4ACqql4ER8cGZCN4qlIJLJvBwpF4yJ68V4ABEYIDmG1WGgRLUpd5eAB3Y4ubWJLapdKZbJ5KgFIpwUoVaq1eqNZqtDpdSw9Zh9QKDYYlYWi+AlKEwCkI+IFSyscaTEDTWaIABsAEZFstVvMjTs9h4gyHI0cTohkyBLtdbmR5s9Xjg8J9y1sfh4WBwuHxgaC0ODfMxrIwiGw2jAMWA2pYAEZkCi8SzHIcj8ekSeWZi0WdjsgE3jDtekcxWGwMwTdrCs1zuEAAYSE1l4zF4fdYA94xxvvBS7BIENIzDAu0N1GNSAZFkxzmgQhTFGUlQ1HUDRNC07SdN0vT9IGHasHAJRLqsYZoBGADEh7WFGUzbAwhYAEwAMwpj+aaIAArBmKJ4IRx75u85EXFcX5lvcTzRvw0DvCAe62PYwAOD4jxApoli8AA5AAAs6iFusktrQQ6TQlAc8kANy7vS4mMsGAqsLw0mArJCnKQhrruhp9qwWggZMti+mGfuxmsRZMlhDZKn2epUFOY6qHsOhJSsfpThqcwSCgLEYBwOCeCVCAjyPEAA="}
import { Base } from '@studiometa/js-toolkit/Base';
import { useScroll } from '@studiometa/js-toolkit/useScroll';
import { clamp } from '@studiometa/js-toolkit/utils/clamp';
```

Which one to reach for depends on how the code is delivered:

- **With a bundler**, prefer the barrel. Tree-shaking removes what you do not import, and the barrel keeps the import lines short.
- **From an ESM CDN, with no build step**, prefer the subpath. There is no bundler to shake the graph, so a barrel import downloads the barrel's whole module graph before the first line of your code runs.

The subpath layout is what keeps a dependency contained. `morphdom` is reachable through [`swap()`](/api/dom/swap.html) only, so a page that never swaps content never downloads it.

## No build step

v4 needs no compiler. Every decorator is sugar over a function that works without it, so a page loaded from an ESM CDN keeps the whole framework:

```html
<script type="module">
  import { Base } from 'https://esm.sh/@studiometa/js-toolkit/Base';
  import { registerComponent } from 'https://esm.sh/@studiometa/js-toolkit/registerComponent';

  class Counter extends Base {
    static config = { name: 'Counter', refs: ['output'] };

    count = 0;

    onClick() {
      this.count += 1;
      this.$refs.output.textContent = String(this.count);
    }
  }

  registerComponent(Counter);
</script>
```

## With a build step

### Vite

Nothing to configure for the framework itself. Vite 8 transforms TypeScript with Oxc, which passes decorators through untouched — so if you use the [decorators](/guide/going-further/using-decorators.html), add a transform that compiles them:

```js
// vite.config.js
import { defineConfig } from 'vite';
import swc from '@rollup/plugin-swc';

export default defineConfig({
  plugins: [
    {
      ...swc({ swc: { jsc: { target: 'es2022', transform: { decoratorVersion: '2023-11' } } } }),
      // Compile only the files that contain a decorator.
      enforce: 'pre',
    },
  ],
});
```

### TypeScript

Stage-3 decorators need no flag on TypeScript 5. Turn `experimentalDecorators` **off**:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Preserve",
    "moduleResolution": "bundler",
    "experimentalDecorators": false,
    "useDefineForClassFields": true,
    "strict": true
  }
}
```

See [TypeScript](/guide/going-further/typing-components.html) for how to type a component's refs, options and events.

## Autoloading

A page that declares its components in the markup does not have to import them all up front. Map each `data-component` token to a dynamic import and the registry downloads a chunk when an element needs it:

```js
import { registerManifest } from '@studiometa/js-toolkit';

registerManifest({
  Accordion: () => import('./components/Accordion.js'),
  Map: { load: () => import('./components/Map.js'), mountStrategy: 'visible' },
});
```

See [Autoloading](/guide/going-further/autoloading.html).

## Agent skills

The package ships the `studiometa-js-toolkit` [agent skill](https://agentskills.io). It teaches coding agents the v4 API and holds the documentation of the installed version, so an agent does not write v3 code. Link it into your project with the [`skills` CLI](https://github.com/vercel-labs/skills):

```bash
npx skills experimental_sync
```

The command links the skills of your dependencies from `node_modules` into the agent folders (`.agents/skills/`, `.claude/skills/`…). `@studiometa/ui` asks the CLI for this skill too, so a project that only lists `@studiometa/ui` also gets it.

Without npm, install the skills from this website. It publishes them at `/.well-known/agent-skills/index.json`, as the [Agent Skills Discovery](https://specification.website/spec/agent-readiness/agent-skills-discovery/) convention defines:

```bash
npx skills add https://js-toolkit.studiometa.dev
```

These skills match the version that this website documents, which can differ from the version that your project installs. Prefer `npx skills experimental_sync` in a project that installs the package.
