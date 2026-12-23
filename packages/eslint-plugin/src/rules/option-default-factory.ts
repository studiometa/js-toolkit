import {
  createRule,
  findComponentConfig,
  getKeyName,
  getProperty,
  isFunctionNode,
  unwrapTypeAssertion,
  walk,
  type Node,
  type RuleContext,
} from '../utils/ast.ts';

const STATIC_GLOBALS = new Set(['undefined', 'NaN', 'Infinity']);

/**
 * Returns true if evaluating the expression once per instance, instead of once
 * per class, can only give an equal value: literals all the way down.
 */
function isStaticValue(value: Node | null): boolean {
  const node = value && unwrapTypeAssertion(value);

  // A hole in an array literal.
  if (!node) return true;

  switch (node.type) {
    case 'Literal':
      return true;
    case 'Identifier':
      return STATIC_GLOBALS.has(node.name);
    case 'TemplateLiteral':
      return node.expressions.every(isStaticValue);
    case 'UnaryExpression':
    case 'SpreadElement':
      return isStaticValue(node.argument);
    case 'ArrayExpression':
      return node.elements.every(isStaticValue);
    case 'ObjectExpression':
      return node.properties.every((property: Node) =>
        property.type === 'Property'
          ? (!property.computed || isStaticValue(property.key)) && isStaticValue(property.value)
          : isStaticValue(property),
      );
    default:
      return isFunctionNode(node);
  }
}

/**
 * Returns true if the expression cannot move into an arrow function.
 */
function hasAwaitOrYield(node: Node): boolean {
  let found = false;
  walk(node, (inner: Node) => {
    if (found || isFunctionNode(inner)) return false;
    found = inner.type === 'AwaitExpression' || inner.type === 'YieldExpression';
  });
  return found;
}

export const optionDefaultFactory = createRule({
  meta: {
    type: 'problem',
    fixable: 'code',
    hasSuggestions: true,
    docs: {
      description: 'Require a factory for an option default which is an object or an array',
    },
    messages: {
      literalDefault:
        'Option "{{name}}" declares a literal {{kind}} default, which every instance of this component then shares — one instance mutating it mutates it for all of them. Declare it as a factory: `default: () => ({{example}})`.',
      suggestFactory:
        'Wrap the default in a factory. Its expressions then run once per instance, not once per class.',
    },
  },
  createOnce(context: RuleContext) {
    /**
     * Wrapping a pure literal is safe. An expression which calls or reads
     * something would run at another time and more than once, so that one is a
     * suggestion.
     */
    function wrap(fallback: Node): object {
      if (hasAwaitOrYield(fallback)) return {};

      const fix = (fixer: any) => {
        const text = context.sourceCode.getText(fallback);
        const body = fallback.type === 'ObjectExpression' ? `(${text})` : text;
        return fixer.replaceText(fallback, `() => ${body}`);
      };

      return isStaticValue(fallback)
        ? { fix }
        : { suggest: [{ messageId: 'suggestFactory', fix }] };
    }

    function check(node: Node) {
      const options = getProperty(findComponentConfig(node), 'options');
      if (options?.type !== 'ObjectExpression') return;

      for (const property of options.properties ?? []) {
        if (property.type !== 'Property') continue;

        const name = getKeyName(property);
        if (!name || property.value?.type !== 'ObjectExpression') continue;

        const fallback = getProperty(property.value, 'default');
        if (!fallback) continue;

        if (fallback.type === 'ObjectExpression') {
          context.report({
            node: fallback,
            messageId: 'literalDefault',
            data: { name, kind: 'object', example: '{}' },
            ...wrap(fallback),
          });
        } else if (fallback.type === 'ArrayExpression') {
          context.report({
            node: fallback,
            messageId: 'literalDefault',
            data: { name, kind: 'array', example: '[]' },
            ...wrap(fallback),
          });
        }
      }
    }

    return {
      ClassDeclaration: check,
      ClassExpression: check,
    };
  },
});
