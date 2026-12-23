# getUnmountedInstances

```ts
getUnmountedInstances<T extends Base = Base>(name: string, root?: ParentNode): T[]
getUnmountedInstances<T extends Base = Base>(el: Element): T[]
```

The instances of a component name that **were built and are not mounted**, in DOM order — or the same on one element, in mount order.

## Usage

```js twoslash
// @twoslash-cache: {"v":1,"hash":"ea4a737ab3c3e1447917c25ad8ccf771823d1c70944972a3453800fe5d1e1102","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808AKAQwBsBLZuASgAIAzAK5gAxmnYQwvAOYw0AVTABbCMJpQAkmDhpmo+AB4AKrzo0wUOLwBCXGLwC8NuwdtwYABVIQscAHx+jGDMSjCIvDqk7GDSFLzeEGgA/OEezKQwYGgActAw3OFGyAC6vIwA1ACMvMRkrBDMUNwAOmDsSlgQpGgycooqajCa2rr6CFRQECIIiCBG+PbROnoi8DX8vMy8IhAdkpk9waG8aPjMPQDuZPYARoLsrD16UJsZvJA9A1lDcdGtACIAeQAsjVSLBSAA6VqtebsKydLCCVjnCRSeERJRsVibCwRHAidj8dgiSG8DQ9DEXM5PXgAKjpGRIpDg7BurBgDN4XzQrUi5xg0gwvA5zBIVhuMHw0Sg4QABtEALREdgwC5y3EvOWhKCcRAa4Q8k4LdikXhLUarXjUzKtU72HYWdjiSQRNA+KyEVi6mKa3gAaxgMCw5p6/C6xod3jgrN9N2YIn9cTgEEjrQtK3sywwVmikdMHNCWQA5FYsSGLs78Lw5QASeHA1TfF4OVsCNjuOVkgCCrUdkUEYgjp3OEUHqyGQ14kvDby2/GYD2i0hrPKGjG4GpRFk91xOEAg0LArQA6jTzVY6R86bwFhlwltYCIUaRUa7qRB3NsUTH3jBma8UQkFAcTPJsrRPi+b5SJWpxQK+FxSDcwpbDcGTMP6nTRGgZLZDAVZkLeXC4uaIyZpsTysKwR6tAAyjsWDLn69q8LAugiAsUCKjAhYHNOHB4nAnRPG8rTAAAAgJ/q8K0shoFoyxjK0AC+rTFpClDUMw0gzMgyAgFJmn4GgaC+IgAD05kAFZwIq7oQKw/rOpCOiCLquxyMwkKwEQ5nMIx5kZNI8JoKQGDmXJ/RNuoCmWvAkLGUorAgMUxRUMs3RIAAnFQHIxKcSAAEyVFQuikHJeCRco0VDLFmbjAZ0S4IgAAMVAcekCY0OQiBZcpFDoNgzUELU5ClWYTBsJwPC9Ao1WDMMimrHArguG4njeL4ARBCEYRulEMRxAkySpOkBy5LABTOO4q3uF4Hp+CUZRVDUzL1I0LRtHs3SzVFC11WMmmTNMeDzIsZFjOsmzbLsnRgHxRz2COlx7ncDxPHiZ3vIk3I1SBpEAiCYIQjRYBwgiPjItBF6YtifpCTAhLEqS5KUlY1KjlsDJMmQrLspyN48nyoUCkKIowGKayStKFjykqKpqhqYHakMeoGvNWSRqapFLfYNrHlkCww06LpSDoHq3g5PormBgbBqGAjDkbIjRrGK7xomyapva6YQ1a2a5lILE8TARZoKW3L+daVY1vWcCNgtjhtgurCdj2faSAOQ5msjY4iBOsAvDOXT2POi4CSu2p4xuW7PLubz2aTZ6jhiV6JDed57Y+jNQab1qEF+z5cFY8MAekQE/H6zAQT3nV97B+DwcwiHTih07oZhEDYbh+H2maZxWHoOtxRRmxUaT9E+ExYEsWxCacdxvGa+yMr4jjWNiZJ0TSbJcgA8tKk1IaVKtpXS+lDJUGMqZOAFlrK2Xso5Zyrl3KhF0N5f8fkApBRCmFCKfQNYxT9vFRKyVUrpTKgwRAAA2AArLlTI0gCqIGKiA8qchKr4LXItOKDUBLNUKu1M4r4xBkCQC1fqg0cB4EIMyTSNB6BMCwJtMgmA+DdlIK+DAt0YDaPultPwkI8qMPwOEMAgglCSjGiAYGMwQAAHE5BWAjO4NAVgWJGNOFDFi49mAYDJOTGmWwzEWMIvsW87BpB3mNEfFi0pInwEpBYOgpF8w+L8ZpDKlCspUPoflfASAclaTYZQgyDCCq5SakVQRnURE9QAMyVGUmlEAOxYB4HaJ0H6wBfoENqkQqwykBDeCULwYs4lkESFQcwOBdkDyIPDgAbhhDETheN/7wEYMWAAauwWAEBizcEMWU/ACzNJTKQKAMwmRWSSDwDZEAyllJAA"}
import { getUnmountedInstances } from '@studiometa/js-toolkit';

getUnmountedInstances('Video').length;
```

## What this population is

It is small and specific. It is what a **reversible** mount strategy leaves behind: `in-view` and `media:` unmount their instance when the condition stops holding and keep it for the crossing back, so the instance stays in the element's map with `$isMounted === false`.

A constructor that succeeded before a failing `mounted()` lands here too.

## What is _not_ here

- **A declaration whose class never arrived.** A lazy entry that has not loaded has no instance at all.
- **A declaration withdrawn by a breakpoint.** That instance is unmounted _and deleted_ from the map, so the name later declared again builds a new one.
- **A component still waiting on a mount strategy.** It has never been constructed.

Neither has an instance, so neither can be in a list of them.

## The two overloads

```ts
(name: string, root?: ParentNode): T[]
(el: Element): T[]
```

- **The name form** searches the descendants of `root`, which defaults to the document. `root` is a `ParentNode` and the call is `querySelectorAll`, so it never matches `root` itself.
- **The element form** reads the element's instance map directly and never consults the DOM, so it answers for a **detached** element as readily as for a connected one. The name form cannot: `document.querySelectorAll()` does not see a detached element. Pass the detached root as `root` when a name lookup has to reach inside it.

## How the narrowing works

`selectorFor(name)` over-matches on purpose — it lists the responsive spellings of `data-component` too — and **the instance-map read is what removes an inactive declaration**, because a breakpoint-withdrawn component is destroyed _and_ deleted from the map.

A matching element with no instance is skipped, and that is the whole narrowing. There is no mount filter, because it never did that work.
