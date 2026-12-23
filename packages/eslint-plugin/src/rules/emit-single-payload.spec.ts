import { describe, it } from 'vitest';
import { tester } from '../utils/rule-tester.ts';
import { emitSinglePayload } from './emit-single-payload.ts';

const component = (body: string) => `class Slider extends Base {
  static config = { name: 'Slider' };
  onClick(event, index, args) { ${body} }
}`;

describe('emit-single-payload', () => {
  it('passes and fails correctly', () => {
    tester.run('emit-single-payload', emitSinglePayload as any, {
      valid: [
        component(`this.$emit('open');`),
        component(`this.$emit('open', undefined);`),
        component(`this.$emit('open', void 0);`),
        component(`this.$emit('slide', { index });`),
        component(`this.$emit('slide', ['a']);`),
        component(`this.$emit(\`drag-\${event}\`, this.props);`),
        // The type of a variable is not known here.
        component(`this.$emit('slide', index);`),
        component(`this.$emit('slide', index ? { index } : undefined);`),
        // A spread can hold nothing.
        component(`this.$emit('slide', ...args);`),
        component(`this.$emit(...args);`),
        component(`this.$emit('slide', { index }, ...args);`),
        // Not a call of this component.
        component(`other.$emit('slide', 1, 2);`),
        `class Store { save() { this.$emit('save', 1, 2); } }`,
        // The class decides what its own \`$emit()\` takes.
        `class Slider extends Base {
           static config = { name: 'Slider' };
           $emit(event, ...args) { return super.$emit(event, { args }); }
           onClick() { this.$emit('slide', 1, 2); }
         }`,
      ],
      invalid: [
        {
          code: component(`this.$emit('slide', index, 'left');`),
          errors: [{ messageId: 'tooManyArguments' }],
        },
        {
          code: component(`this.$emit('slide', { index }, event);`),
          errors: [{ messageId: 'tooManyArguments' }],
        },
        ...[
          `1`,
          `'left'`,
          `null`,
          `true`,
          `-1`,
          `!index`,
          `\`\${index}\``,
          `index + 1`,
          `() => {}`,
        ].map((payload) => ({
          code: component(`this.$emit('slide', ${payload});`),
          errors: [{ messageId: 'invalidPayload' }],
        })),
      ],
    });
  });
});
