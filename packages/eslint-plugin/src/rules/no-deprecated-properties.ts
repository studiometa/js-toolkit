import {
  createRule,
  findComponentConfig,
  findEnclosingClass,
  findMember,
  getAncestors,
  getKeyName,
  getProperty,
  hasCommentInside,
  isBaseSubclass,
  isComponentClass,
  isInstanceThis,
  walk,
  type Node,
  type RuleContext,
} from '../utils/ast.ts';

/** Deprecated in v3, still present at runtime. */
const V3_DEPRECATED = new Map([
  ['$parent', '$closest()'],
  ['$root', '$closest()'],
  ['$children', '$query()'],
]);

/** Removed in v4. Reaching for any of these is a runtime error, not a warning. */
const V4_REMOVED = new Map([
  ['$parent', '$closest()'],
  ['$root', '$closest()'],
  ['$children', '$watchChildren()'],
  ['$update', 'nothing — $refs and $options read the DOM on every access'],
  // `$warn` is not listed: v4 has one again, and it is a different thing from
  // v3's logger — it reports on the cancelable diagnostic channel, filling in
  // the component name and element, rather than writing to the console. See
  // `$error` for the counterpart that carries a cause.
  ['$log', 'console.log()'],
  ['$terminate', '$unmount()'],
]);

/** Methods v4 no longer calls. Defining one is dead code. */
const V4_REMOVED_METHODS = new Map([
  ['updated', '$watchChildren(), or an option<Name>Changed() hook'],
  ['terminated', 'unmounted()'],
]);

/** `$services` survives, but its two switches do not. */
const V4_REMOVED_SERVICE_METHODS = new Map([
  ['enable', 'this.$services.<hook>.start()'],
  ['disable', 'this.$services.<hook>.stop()'],
]);

/** The hooks a v4 mixin puts on `$services`. v3's `loaded` is not ported. */
const V4_SERVICE_HOOKS = new Set([
  'dragged',
  'intersected',
  'keyed',
  'moved',
  'mutated',
  'resized',
  'scrolled',
  'scrolledInView',
  'ticked',
]);

/** Parents whose statement list can lose one statement. */
const STATEMENT_LISTS = new Set(['BlockStatement', 'StaticBlock', 'SwitchCase']);

/**
 * Returns the names of the members that `mounted()` reaches through `this`,
 * itself included, without leaving the class.
 */
function membersReachedFromMounted(classNode: Node): Set<string> {
  const reached = new Set(['mounted']);

  // A `Set` iterates over the entries added while it is being read.
  for (const name of reached) {
    const member = findMember(classNode, name);
    if (!member) continue;

    walk(member.value, (inner: Node) => {
      if (
        inner.type === 'MemberExpression' &&
        !inner.computed &&
        inner.object?.type === 'ThisExpression' &&
        findMember(classNode, inner.property?.name)
      ) {
        reached.add(inner.property.name);
      }
    });
  }

  return reached;
}

/**
 * Removes a statement, with its line when it is alone on it.
 */
function removeStatement(fixer: any, statement: Node, text: string) {
  const [start, end] = statement.range;
  const lineStart = text.lastIndexOf('\n', start - 1) + 1;
  const newLine = text.indexOf('\n', end);
  const lineEnd = newLine === -1 ? text.length : newLine + 1;
  const isAlone =
    text.slice(lineStart, start).trim() === '' && text.slice(end, lineEnd).trim() === '';

  return fixer.removeRange(isAlone ? [lineStart, lineEnd] : [start, end]);
}

export const noDeprecatedProperties = createRule({
  meta: {
    type: 'problem',
    fixable: 'code',
    hasSuggestions: true,
    docs: {
      description: 'Disallow deprecated Base properties, and the members v4 removed',
    },
    schema: [
      {
        type: 'object',
        properties: { version: { enum: ['v3', 'v4'] } },
        additionalProperties: false,
      },
    ],
    messages: {
      deprecated: '"{{name}}" is deprecated. Use {{replacement}} instead.',
      removed: '"{{name}}" is removed in v4. Use {{replacement}} instead.',
      removedMethod:
        '"{{name}}()" is removed in v4, so this method is never called. Use {{replacement}} instead.',
      removedConfig:
        '`config.emits` is removed in v4. Declare the events in the `$emits` type of the component instead — nothing of it stays in the bundle.',
      stoppedInMounted:
        '"$services.disable" is removed in v4, and v4 starts the service after mounted(), so a .stop() here has no effect. Pass `{ manual: true }` to the service mixin instead.',
      suggestUnmount:
        'Call $unmount(). Unlike $terminate(), it lets the component mount again, for example when its element moves.',
      suggestConsoleLog:
        'Call console.log(). Unlike $log(), it always logs, and without the id of the component.',
      suggestRemoveUpdate:
        'Remove the $update() call. The updated() hook of this class, or the code that waits for the update, needs a manual change.',
      suggestQuery:
        "Call $query('{{child}}'). Unlike $children, it only returns mounted components, and never a promise.",
      suggestUnmounted:
        'Rename terminated() to unmounted(). Unlike terminated(), it runs on each unmount.',
    },
  },
  createOnce(context: RuleContext) {
    /**
     * `createOnce` runs once for the whole run, while `context` tracks the file
     * being linted. Options are therefore read per file, at report time.
     */
    const isV4Mode = (): boolean => context.options?.[0]?.version === 'v4';

    /**
     * v3 resolves a component class by its `Base` superclass; v4 also writes
     * `extends with<Service>(…)` and `@component({ … })`.
     */
    function isComponent(node: Node): boolean {
      return isV4Mode() ? isComponentClass(node) : isBaseSubclass(node, context);
    }

    function enclosingComponent(node: Node): Node | null {
      const enclosing = findEnclosingClass(getAncestors(node, context));
      return enclosing && isComponent(enclosing) ? enclosing : null;
    }

    /**
     * What `this.$services.enable('ticked')` can become. `enable()` returned a
     * function where `start()` returns nothing, so only a statement is fixed.
     */
    function fixService(node: Node, name: string, classNode: Node): object {
      const call = node.parent;
      const argument = call?.arguments?.[0];
      const statement =
        call?.parent?.type === 'ChainExpression' ? call.parent.parent : call?.parent;

      if (
        call?.type !== 'CallExpression' ||
        call.callee !== node ||
        call.optional === true ||
        node.computed ||
        call.arguments.length !== 1 ||
        argument.type !== 'Literal' ||
        !V4_SERVICE_HOOKS.has(argument.value) ||
        statement?.type !== 'ExpressionStatement' ||
        !isInstanceThis(node, classNode, context) ||
        hasCommentInside(call, context)
      ) {
        return {};
      }

      const method = name === 'enable' ? 'start' : 'stop';

      return {
        fix: (fixer: any) =>
          fixer.replaceTextRange(
            [node.property.range[0], call.range[1]],
            `${argument.value}.${method}()`,
          ),
      };
    }

    /**
     * Returns true if `mounted()` runs the node. v3 started the services before
     * `mounted()`, v4 starts them after: a `.stop()` there is undone at once.
     */
    function runsInMounted(node: Node, classNode: Node): boolean {
      const ancestors = getAncestors(node, context);
      const member = ancestors[ancestors.indexOf(classNode.body) + 1];
      const name = member && getKeyName(member);
      return Boolean(name) && membersReachedFromMounted(classNode).has(name as string);
    }

    function reportService(node: Node, name: string, classNode: Node) {
      if (name === 'disable' && runsInMounted(node, classNode)) {
        context.report({ node, messageId: 'stoppedInMounted' });
        return;
      }

      context.report({
        node,
        messageId: 'removed',
        data: {
          name: `$services.${name}`,
          replacement: V4_REMOVED_SERVICE_METHODS.get(name),
        },
        ...fixService(node, name, classNode),
      });
    }

    /**
     * Returns true if removing the statement leaves the ones around it apart:
     * without a semicolon, `a()\n[b]` is one expression.
     */
    function isSafeToRemove(statement: Node): boolean {
      if (!STATEMENT_LISTS.has(statement.parent?.type)) return false;

      const previous = context.sourceCode.getTokenBefore(statement);
      const next = context.sourceCode.getTokenAfter(statement);

      return previous?.value === ';' || previous?.value === '{' || !/^[([`+\-/]/.test(next?.value);
    }

    /** Refs are live in v4, so a bare `this.$update();` has nothing left to do. */
    function fixUpdate(node: Node, classNode: Node): object {
      const call = node.parent;
      if (call?.type !== 'CallExpression' || call.callee !== node) return {};
      if (call.arguments.length > 0 || hasCommentInside(call, context)) return {};

      const isAwaited = call.parent?.type === 'AwaitExpression';
      const statement = isAwaited ? call.parent.parent : call.parent;
      if (statement?.type !== 'ExpressionStatement' || !isSafeToRemove(statement)) return {};

      const fix = (fixer: any) => removeStatement(fixer, statement, context.sourceCode.text);

      return isAwaited || findMember(classNode, 'updated')
        ? { suggest: [{ messageId: 'suggestRemoveUpdate', fix }] }
        : { fix };
    }

    /** `this.$children.Foo` or `this.$children['Foo']`, when it is only read. */
    function suggestQuery(node: Node): object {
      const access = node.parent;
      if (access?.type !== 'MemberExpression' || access.object !== node) return {};

      const child = access.computed ? access.property.value : access.property.name;
      if (typeof child !== 'string' || !/^[A-Z]\w*$/.test(child)) return {};

      const { parent } = access;
      if (parent?.type === 'AssignmentExpression' && parent.left === access) return {};
      if (parent?.type === 'UnaryExpression' && parent.operator === 'delete') return {};

      return {
        suggest: [
          {
            messageId: 'suggestQuery',
            data: { child },
            fix: (fixer: any) => fixer.replaceText(access, `this.$query('${child}')`),
          },
        ],
      };
    }

    /** What a removed member can become, as a `fix`, a `suggest` or nothing. */
    function fixMember(node: Node, name: string, classNode: Node): object {
      // A class which declares the member itself calls its own.
      if (node.computed || findMember(classNode, name)) return {};
      if (!isInstanceThis(node, classNode, context)) return {};

      const isCallee = node.parent?.type === 'CallExpression' && node.parent.callee === node;

      switch (name) {
        case '$update':
          return fixUpdate(node, classNode);
        case '$children':
          return suggestQuery(node);
        case '$log':
          return isCallee
            ? {
                suggest: [
                  {
                    messageId: 'suggestConsoleLog',
                    fix: (fixer: any) => fixer.replaceText(node, 'console.log'),
                  },
                ],
              }
            : {};
        case '$terminate':
          return isCallee
            ? {
                suggest: [
                  {
                    messageId: 'suggestUnmount',
                    fix: (fixer: any) => fixer.replaceText(node.property, '$unmount'),
                  },
                ],
              }
            : {};
        default:
          return {};
      }
    }

    /** `terminated()` ran once per element; `unmounted()` runs on each unmount. */
    function suggestUnmounted(node: Node, classNode: Node): object {
      const isTaken = findMember(classNode, 'unmounted') || findMember(classNode, 'destroyed');
      if (isTaken || node.computed) return {};

      return {
        suggest: [
          {
            messageId: 'suggestUnmounted',
            fix: (fixer: any) => fixer.replaceText(node.key, 'unmounted'),
          },
        ],
      };
    }

    return {
      MemberExpression(node: Node) {
        const name = node.property?.name;
        if (!name) return;

        const isV4 = isV4Mode();

        // `this.$services.enable(…)` — the receiver is a member, not `this`.
        if (
          isV4 &&
          V4_REMOVED_SERVICE_METHODS.has(name) &&
          node.object?.type === 'MemberExpression' &&
          node.object.object?.type === 'ThisExpression' &&
          node.object.property?.name === '$services'
        ) {
          const component = enclosingComponent(node);
          if (component) reportService(node, name, component);
          return;
        }

        const members = isV4 ? V4_REMOVED : V3_DEPRECATED;
        if (!members.has(name)) return;

        // Only flag `this.$parent` etc. — not arbitrary object access
        if (node.object?.type !== 'ThisExpression') return;
        const component = enclosingComponent(node);
        if (!component) return;

        context.report({
          node,
          messageId: isV4 ? 'removed' : 'deprecated',
          data: { name, replacement: members.get(name) },
          ...(isV4 ? fixMember(node, name, component) : {}),
        });
      },

      MethodDefinition(node: Node) {
        if (!isV4Mode()) return;

        const name = getKeyName(node);
        if (!name || !V4_REMOVED_METHODS.has(name)) return;
        if (node.static === true) return;
        const component = enclosingComponent(node);
        if (!component) return;

        context.report({
          node: node.key ?? node,
          messageId: 'removedMethod',
          data: { name, replacement: V4_REMOVED_METHODS.get(name) },
          ...(name === 'terminated' ? suggestUnmounted(node, component) : {}),
        });
      },

      ClassDeclaration(node: Node) {
        checkConfig(node);
      },
      ClassExpression(node: Node) {
        checkConfig(node);
      },
    };

    function checkConfig(node: Node) {
      if (!isV4Mode() || !isComponent(node)) return;

      const config = findComponentConfig(node);
      const emits = getProperty(config, 'emits');
      if (!emits) return;

      context.report({ node: emits, messageId: 'removedConfig' });
    }
  },
});
