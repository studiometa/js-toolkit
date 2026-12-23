import {
  createRule,
  findEnclosingClass,
  findMember,
  getAncestors,
  getKeyName,
  isComponentClass,
  isFunctionNode,
  isInstanceThis,
  type Node,
  type RuleContext,
} from '../utils/ast.ts';

/**
 * v4 renamed `$destroy()` to `$unmount()` and `destroyed()` to `unmounted()`.
 *
 * There is no destroyed state in v4: `#isMounted` is one boolean with two
 * values, and the method documented itself as "the reversible inverse of
 * `$mount()`". `$mount()`/`$unmount()` and `mounted()`/`unmounted()` are
 * symmetric pairs where `$mount()`/`$destroy()` was not, which is the same
 * rename Vue 3 made to `beforeDestroy`/`destroyed`.
 *
 * ## Why this is its own rule and not an entry in `no-deprecated-properties`
 *
 * Three reasons, and the first is the one that decides it.
 *
 * **`no-deprecated-properties` only flags a member expression whose object is
 * `this`.** That guard is deliberate — `$parent` and `$root` are ordinary
 * enough words that flagging `someLibrary.$parent` would be noise. But most
 * `$destroy()` calls are `instance.$destroy()`: from a registry, from a test,
 * from application code holding an instance. Folding the rename in would
 * therefore miss the common case, and lifting the guard for one entry would
 * lift it for every entry, which is exactly the false positive that guard
 * exists to prevent.
 *
 * **A rename is always fixable, and most of `no-deprecated-properties` is
 * not.** `$parent` → `$closest()` and `$children` → `$watchChildren()` are not
 * safe textual rewrites; they change the shape of the call and often the logic
 * around it. That rule only fixes the few reports whose result is the same.
 *
 * **The two rules say different things.** `no-deprecated-properties` reports
 * v3 names that v4 dropped. `$destroy` was never a v3-only name: it is v4's
 * own, renamed while v4 is unreleased. This rule's whole lifetime is that
 * rename window, and it is meant to be deleted, not grown.
 *
 * ## What is flagged, and what is not
 *
 * The two halves are deliberately asymmetric, because the two names are.
 *
 * `$destroy` is flagged on **any** receiver — `this.$destroy()`,
 * `instance.$destroy()`, `super.$destroy()` — and on a `$destroy()` method
 * definition, which is the shape a service mixin overriding the framework's
 * teardown writes. The `$` prefix is the toolkit's own namespace, and the rule
 * ships in `configs.v4` only, which a project turns on when it is on v4. That
 * opt-in is the guard against rewriting an unrelated library's API.
 *
 * `destroyed` has no such prefix — `emitter.destroyed`, `record.destroyed`
 * and a `destroyed` boolean are all ordinary code — so that half is narrowed
 * to the places where it can only mean the hook, all inside a class that reads
 * as a v4 component: a non-static `destroyed()` method definition (or a field
 * holding a function), a `super.destroyed()` call, and a `this.destroyed` read
 * when that same class defines the hook — renaming the definition alone would
 * leave that one pointing at nothing. A plain `foo.destroyed()` call is left
 * alone.
 *
 * A class which already declares the v4 name next to the v3 one, to support
 * both versions, is reported and not fixed: the rename would declare the same
 * member twice, and the last one would silently win.
 *
 * Computed access (`instance['$destroy']()`) is not flagged. It is rare, and a
 * fixer would have to guess the quote style of a string it did not write.
 */
export const noDestroyLifecycle = createRule({
  meta: {
    type: 'problem',
    fixable: 'code',
    docs: {
      description:
        'Require the v4 names `$unmount()` and `unmounted()` over `$destroy()` and `destroyed()`',
    },
    messages: {
      renamedMethod: '`$destroy()` is named `$unmount()` in v4.',
      renamedHook: 'The `destroyed()` hook is named `unmounted()` in v4.',
    },
  },
  createOnce(context: RuleContext) {
    function inComponent(node: Node): boolean {
      const enclosing = findEnclosingClass(getAncestors(node, context));
      return Boolean(enclosing) && isComponentClass(enclosing as Node);
    }

    function rename(node: Node, target: Node, messageId: string, from: string, to: string) {
      const enclosing = findEnclosingClass(getAncestors(node, context));
      const hasBothNames =
        Boolean(enclosing) &&
        Boolean(findMember(enclosing as Node, from)) &&
        Boolean(findMember(enclosing as Node, to));

      context.report({
        node: target,
        messageId,
        ...(hasBothNames ? {} : { fix: (fixer: any) => fixer.replaceText(target, to) }),
      });
    }

    const renameMethod = (node: Node, target: Node) =>
      rename(node, target, 'renamedMethod', '$destroy', '$unmount');

    const renameHook = (node: Node, target: Node) =>
      rename(node, target, 'renamedHook', 'destroyed', 'unmounted');

    /**
     * `this.destroyed` is an ordinary name, unless the class around it defines
     * the hook.
     */
    function readsOwnHook(node: Node): boolean {
      if (node.object?.type !== 'ThisExpression') return false;

      const enclosing = findEnclosingClass(getAncestors(node, context));
      const member = enclosing && findMember(enclosing, 'destroyed');

      return Boolean(member) && isHook(member as Node) && isInstanceThis(node, enclosing!, context);
    }

    function isHook(member: Node): boolean {
      return (
        (member.type === 'MethodDefinition' && member.kind === 'method') ||
        (member.type === 'PropertyDefinition' &&
          Boolean(member.value) &&
          isFunctionNode(member.value))
      );
    }

    function checkDefinition(node: Node) {
      if (node.computed || !node.key) return;

      const name = getKeyName(node);

      // A mixin overrides the framework's own teardown, which is why this is
      // not restricted to a class that reads as a component.
      if (name === '$destroy' && node.type === 'MethodDefinition') {
        renameMethod(node, node.key);
        return;
      }

      if (name !== 'destroyed' || node.static === true) return;
      if (!isHook(node) || !inComponent(node)) return;

      renameHook(node, node.key);
    }

    return {
      MemberExpression(node: Node) {
        if (node.computed) return;

        const name = node.property?.name;

        if (name === '$destroy') {
          renameMethod(node, node.property);
          return;
        }

        // `super.destroyed()` chains the hook of a mixin or an abstract
        // component, so the receiver settles what a bare name cannot.
        if (
          name === 'destroyed' &&
          (node.object?.type === 'Super' || readsOwnHook(node)) &&
          inComponent(node)
        ) {
          renameHook(node, node.property);
        }
      },

      MethodDefinition: checkDefinition,
      PropertyDefinition: checkDefinition,
    };
  },
});
