# provideContext

```ts
provideContext<T>(el: Element, key: ContextKey<T>, value: T): { value: T; dispose: () => void }
```

Provides a value to the subtree of `el`.

## Usage

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"acf582a82d3f82cef8e84acf7f5d6cd937096020f19961858521193f4905b84e","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjCMONAAiIEMAbAVxiJ2YPgFsARmUog2XUg0QAOKjxhgA5mnxIArFTRz1MBSG79cKgJZhciAAxVG+OV0Y1ySgL4V02WwWIpfToTZlYOKEs4LAg4QXYACgBKdgBeAD5OCEsoaVl5JABGPRBVDS0kAHZ9Q2M8SOjYi1LrWwcQJxc3KURi718cPEIScmD6PATeSy44FKxSYhyYAGEWGnoAHhEJMnSEmB4hAFFVUTU0CnYAaxgMIVWwdbQAaVutsUlSdMuzASFtz5JITAAA6YHYEM4vD+wg+ZAA3GDIewGjE4kJkmlMkRslBEWBPGDLKIYvJ2PNFrAHk9pFAIIwEIgQAAFBZEJbsLhQ8ycMjiLhoYnsABmEFInPYcD44jQpBgMAAdOwACr4GDCGByeAcCns2DigDu1jgCukBnUjOQyBaYCu0nwaDQWDgiAA9K6AFZwAC0aAgEB4V0saAVbD4kQgZwMCtgRFdXCwlldYSert1S2pIQVDtEPBAAF181R8goAEzVUpqTTaXoAFhqpCMJnTVLWIWkPFaSHanVIrncSHL/WofiGgVG1HbTLCbHYByEAAllQBZAAyJxgZ0eeQMBUQtdLKirFUQh+otRMBw7Xfsjmcfe6HgPw8wgyZwyCk/G05Ys9ed3YTN6H/d4di+Hc5AUWsADYj3KGsAGYGybPB/2vGxuzvLoB33aDPCLDpoH8GcOGAbkBEuVEmnYTw0nJNkMzbeh9h4S5/0uA8knhaQoy4JBQBCNQ4EsFg8DQBBPE8IA==="}
import { createContext, provideContext } from '@studiometa/js-toolkit';

const Key = createContext<number>('answer');
const el = document.body;
// ---cut---
const { value, dispose } = provideContext(el, Key, 42);
```

**Parameters**

- `el` — the element that owns the scope.
- `key` — a [`ContextKey`](./createContext.html).
- `value` — provided **as it is**. Nothing is wrapped.

**Return value**

- `value` — the value, so the call can be an expression.
- `dispose` — stops answering for this key on this element.

## From a component

`$provide()` is the same call with the element filled in, and it returns the value directly so it reads as a field initializer:

```ts twoslash
// @twoslash-cache: {"v":1,"hash":"a0b478e63cf0217dcb48373267e6cbcb6ccf949ca7acc96b8fbb4d3d02458056","data":"N4Igdg9gJgpgziAXAbVAFwJ4AcZJACwgDcYAnEAGhDRgA808BjAGwEM44ACAYQgFcwNclThpWpBogBsVZjDABzNPiQB2KmNIKYkkLwFDKIZgEswuRAAYqjfONaND0gL4V02CwWJkjNengAKVlN2AEpOFnYuACF2GAAeABVOOhowKBi4gAVSCCwuAF5OWLgYHLy4AD4AHTATAFssCAliuKMoCEYERBBE/BgItg4UklIMCIhGiHNBFPp5DIA6X1YFbuRkYzMAayN8NDR8xAB6Y4ArOABaNAgIZm2TNEXRPigTSZ1WRdgiY9YsEzHEAAXWBIk0kgATJDZPIlCpEAAWDTibS6Eq4WRmCzWEC2eyOHyIaGudw4PCEUa+VKBLC5HASDDhfSCMiLRjTABmJgUiE4wFqnCFnDArHqMD5olIZgUAG5as4jKJxJIAMwADlhimUSBk1FROiYXJ5RlM5iQAEYbHZSA4nABOUnUDwU7zCag0noBOl5MiYcKi8WStDSxRKiFIRH2rXwyMorSGnqBzFbc2IK14m12omQyxOzDknqUnwaT0gb30v1Mnj8Vmkdm1tB8gDKPNFzHiYD49QARmRKuGVWoM3JtQiAKzxtFGgym7FIVXWglOSH5l1Ft3U/xe8XKaDhDHxDHlfKVRYAEh9RBMsHirYU7c73b7pEqlQC2xgGD5vFZ9AA0l+d5tsET69v2lQUJwRDBHwEqcPej5duBr6hC2IEdshL4DlQHRdHg5TXrAnCsNBsEDKMPasGgDScDcdH9JwcB8D2IYwAMnLNCRXDMNMCjcQxAwwHI4qzKYJBwIstR9AM5jiPAaCcFeN5kJwADuZiSbU0mMcpsCkExjxcNMgkpCJ8hoFBkCKSZygDPUjYRBgLAwFBcAQJwjwkWAcBqWQcC1MouR8Ao+AjGQ4wCA5BjeVAnDRYIiycAAchAygypwpDCTAcRcF5OWkMw34kRMUwzGgtRqYQpScLAkS2jRJkmFwGnKFAtpqWAnCfjA+RKbkREZQYJjMJ5aBcNlomKQoEDwMs4JDog6rIsYcI6ktU6JiAl4DSpc5poumbLkSFrjmuhZeFSpbbni0yiDWBi/n4TY1n+aCARgwEPqBWEQYOEhIPah2jrG6YwvqCa6CyaBPTSWIHUutqEuQxKIudnjFu6z2BMEJhhIZ32Yc+/YBGYjx48wABq5F8r9pBoQhGFgdhtQNE0LRwBh7SdN0ehZdRAykfzjgmCQZHMHBUlgLUADq0o0FwpQHHITEYGAti5JAfBwEVSUAIKZexgi2rManywMzEMqUsBcHZER8KQWWzLA4kRW5HmQExLFwIw0ovpwEA9qUpASd5AfMPp4twSRnJCCV5h+QZ0wwPN+prEgGyprsVD7IccAnOcVw3HcDxPC8bwfGI3wwL8/yAhyb3HJzhOLPs9TMCCYIgMqAPppY6irWOuqbbozftvtFiHfiSNOBqzhdxysBMEMXDQ6pqQLJkNUCl1TFiDRjATGA3L8UUwAimK8EAORr6QV+cM48rS7vHIxUU6WSTtxAqQE0Ow/QbkMIBEsKEUIT9FRUF3KwJAoAN4+XeGAPA40QDOGcEAA="}
import { Base, createContext, signal, type Signal } from '@studiometa/js-toolkit';

const CountContext = createContext<Signal<number>>('count');
// ---cut---
class Counter extends Base {
  static config = { name: 'Counter' };

  count = this.$provide(CountContext, signal(0));
}
```

::: tip `$provide()` is instance-scoped
It is never released, and it dies with the instance or its element. A component whose declaration is withdrawn keeps providing until its element goes — which is why the call belongs in the constructor or a field initializer, not in `mounted()`.
:::

## Nearest wins

The scope is the subtree, and a nearer provider shadows a further one by answering first and stopping propagation.

## It replays pending requests

A consumer that asked before any provider existed has a pending request with no first answer. `provideContext()` **replays those requests**, which is what makes mount order irrelevant: a child that mounts before its coordinator still gets its answer when the coordinator arrives.

Only a **mounted** provider answers.

## Page-wide

For state that belongs to the page rather than to a subtree, use [`provideRootContext()`](./provideRootContext.html).
