import {
  createRule,
  findEnclosingClass,
  findMember,
  getAncestors,
  isComponentClass,
  isFunctionNode,
  unwrapTypeAssertion,
  type Node,
  type RuleContext,
} from '../utils/ast.ts';

/**
 * Returns true if the syntax alone proves that the value is not an object.
 */
function isNeverAnObject(value: Node): boolean {
  const node = unwrapTypeAssertion(value);

  switch (node.type) {
    case 'Literal':
      return !node.regex;
    case 'TemplateLiteral':
    case 'BinaryExpression':
    case 'UpdateExpression':
      return true;
    case 'UnaryExpression':
      // `void 0` is an omitted payload.
      return node.operator !== 'void';
    default:
      return isFunctionNode(node);
  }
}

/**
 * v3 took any number of arguments and made `detail` their array. v4 takes one
 * object, which *is* the `detail`: it drops the arguments after it, and
 * reports a payload which is not an object.
 *
 * A payload in a variable is left alone, since its type is not known here.
 * There is no fix: only the author knows the names of the values.
 */
export const emitSinglePayload = createRule({
  meta: {
    type: 'problem',
    docs: {
      description: 'Require at most one payload object in this.$emit()',
    },
    messages: {
      tooManyArguments:
        '`$emit()` takes one payload object in v4, so the arguments after it are dropped. Name the values: `this.$emit(event, { first, second })`.',
      invalidPayload:
        'The payload of `$emit()` must be an object in v4. Name the value: `this.$emit(event, { value })`.',
    },
  },
  createOnce(context: RuleContext) {
    return {
      CallExpression(node: Node) {
        const { callee } = node;
        if (callee.type !== 'MemberExpression' || callee.computed) return;
        if (callee.object?.type !== 'ThisExpression' || callee.property?.name !== '$emit') return;

        const [event, payload, ...rest] = node.arguments;
        if (!payload || event.type === 'SpreadElement' || payload.type === 'SpreadElement') return;

        const hasMore = rest.some((argument: Node) => argument.type !== 'SpreadElement');
        if (!hasMore && !isNeverAnObject(payload)) return;

        const enclosing = findEnclosingClass(getAncestors(node, context));
        if (!enclosing || !isComponentClass(enclosing)) return;
        // A class which overrides `$emit()` decides what it takes.
        if (findMember(enclosing, '$emit')) return;

        context.report(
          hasMore
            ? { node, messageId: 'tooManyArguments' }
            : { node: payload, messageId: 'invalidPayload' },
        );
      },
    };
  },
});
