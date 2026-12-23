import { createRule, TOOLKIT_PACKAGE, type Node, type RuleContext } from '../utils/ast.ts';

const MOUNT_STRATEGY = 'a mount strategy: `config.mountStrategy` or `data-mount`';
const MANIFEST = 'a registerManifest() entry with a `mountStrategy`';

/** v3 exports of the package root that v4 does not have. */
const V4_REMOVED_EXPORTS = new Map([
  ['createApp', 'registerComponent() or registerComponents()'],
  ['withExtraConfig', 'a subclass with its own `static config`, which v4 merges'],
  ['withGroup', 'provideRootContext() or createGroup()'],
  ['withMountOnMediaQuery', MOUNT_STRATEGY],
  ['withMountWhenInView', MOUNT_STRATEGY],
  ['withMountWhenPrefersMotion', MOUNT_STRATEGY],
  ['importOnInteraction', MANIFEST],
  ['importOnMediaQuery', MANIFEST],
  ['importWhenIdle', MANIFEST],
  ['importWhenPrefersMotion', MANIFEST],
  ['importWhenVisible', MANIFEST],
]);

function isToolkitSource(source: unknown): boolean {
  return (
    typeof source === 'string' &&
    (source === TOOLKIT_PACKAGE || source.startsWith(`${TOOLKIT_PACKAGE}/`))
  );
}

/**
 * Reports the import and not the call. The source of the import tells v3's
 * `createApp()` from the one of another framework; the name alone does not.
 *
 * There is no fix: each replacement is a different design, not another name.
 */
export const noRemovedImports = createRule({
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow importing the v3 helpers and decorators that v4 removed',
    },
    messages: {
      removedImport: '"{{name}}" is removed in v4. Use {{replacement}} instead.',
    },
  },
  createOnce(context: RuleContext) {
    function check(node: Node, imported: Node) {
      const name = imported?.name ?? imported?.value;
      if (!V4_REMOVED_EXPORTS.has(name)) return;

      context.report({
        node,
        messageId: 'removedImport',
        data: { name, replacement: V4_REMOVED_EXPORTS.get(name) },
      });
    }

    return {
      ImportDeclaration(node: Node) {
        if (!isToolkitSource(node.source.value)) return;

        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier') check(specifier, specifier.imported);
        }
      },

      ExportNamedDeclaration(node: Node) {
        if (!isToolkitSource(node.source?.value)) return;

        for (const specifier of node.specifiers) check(specifier, specifier.local);
      },
    };
  },
});
