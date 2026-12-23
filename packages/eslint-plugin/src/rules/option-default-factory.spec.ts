import { describe, it } from 'vitest';
import { tester } from '../utils/rule-tester.ts';
import { optionDefaultFactory } from './option-default-factory.ts';

const options = (body: string) => `class Foo extends Base {
  static config = { name: 'Foo', options: { ${body} } };
}`;

describe('option-default-factory', () => {
  it('passes and fails correctly', () => {
    tester.run('option-default-factory', optionDefaultFactory as any, {
      valid: [
        `class Foo extends Base {
           static config = {
             name: 'Foo',
             options: { requestInit: { type: Object, default: () => ({}) } },
           };
         }`,
        `class Foo extends Base {
           static config = {
             name: 'Foo',
             options: { items: { type: Array, default: () => [] } },
           };
         }`,
        // A primitive default is shared harmlessly.
        `class Foo extends Base {
           static config = {
             name: 'Foo',
             options: { speed: { type: Number, default: 5 }, mode: { type: String, default: 'a' } },
           };
         }`,
        // Shorthand declarations carry no default at all.
        `class Foo extends Base {
           static config = { name: 'Foo', options: { open: Boolean } };
         }`,
      ],
      invalid: [
        {
          code: options(`a: { type: Object, default: {} }`),
          errors: [{ messageId: 'literalDefault' }],
          output: options(`a: { type: Object, default: () => ({}) }`),
        },
        {
          code: options(`a: { type: Array, default: ['a', -1, [true], undefined] }`),
          errors: [{ messageId: 'literalDefault' }],
          output: options(`a: { type: Array, default: () => ['a', -1, [true], undefined] }`),
        },
        {
          code: options(`a: { type: Object, default: { x: 1 } }, b: { type: Array, default: [] }`),
          errors: [{ messageId: 'literalDefault' }, { messageId: 'literalDefault' }],
          output: options(
            `a: { type: Object, default: () => ({ x: 1 }) }, b: { type: Array, default: () => [] }`,
          ),
        },
        // Comments and parentheses stay.
        {
          code: options(`a: { type: Object, default: ({ /* px */ x: 1 }) }`),
          errors: [{ messageId: 'literalDefault' }],
          output: options(`a: { type: Object, default: (() => ({ /* px */ x: 1 })) }`),
        },
        // These would run later, and once per instance.
        ...[`[next()]`, `[new Date()]`, `[size]`, `[...sizes]`, `[config.size]`].map((value) => ({
          code: options(`a: { type: Array, default: ${value} }`),
          errors: [
            {
              messageId: 'literalDefault',
              suggestions: [
                {
                  messageId: 'suggestFactory',
                  output: options(`a: { type: Array, default: () => ${value} }`),
                },
              ],
            },
          ],
          output: null,
        })),
      ],
    });
  });
});
