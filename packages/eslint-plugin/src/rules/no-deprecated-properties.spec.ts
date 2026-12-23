import { describe, it } from 'vitest';
import { tester } from '../utils/rule-tester.ts';
import { noDeprecatedProperties } from './no-deprecated-properties.ts';

const v4 = [{ version: 'v4' }];

const component = (body: string) => `class Slider extends Base {
  static config = { name: 'Slider' };
${body}
}`;

/** A report with a fix. */
const fixed = (body: string, output: string) => ({
  code: component(body),
  options: v4,
  errors: [{ messageId: 'removed' }],
  output: component(output),
});

/** A report with neither a fix nor a suggestion. */
const reported = (body: string, messageId = 'removed') => ({
  code: component(body),
  options: v4,
  errors: [{ messageId, suggestions: [] }],
  output: null,
});

/** A report with one suggestion, and no fix. */
const suggested = (body: string, suggestion: string, output: string, messageId = 'removed') => ({
  code: component(body),
  options: v4,
  errors: [{ messageId, suggestions: [{ messageId: suggestion, output: component(output) }] }],
  output: null,
});

describe('no-deprecated-properties', () => {
  it('passes and fails correctly', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [
        `import { Base } from '@studiometa/js-toolkit';
         class Slider extends Base {
           mounted() {
             const parent = this.$closest(Base);
             const items = this.$queryAll('.item');
           }
         }`,
        // The v3 names stay silent unless the v4 set is asked for.
        {
          code: `import { Base } from '@studiometa/js-toolkit';
                 class Slider extends Base {
                   mounted() { this.$log('hello'); this.$warn('careful'); }
                   updated() {}
                   static config = { name: 'Slider', emits: ['change'] };
                 }`,
          options: [{ version: 'v3' }],
        },
        // v4 has $warn and $error again: they report on the cancelable
        // diagnostic channel rather than writing to the console.
        {
          code: `class Slider extends Base {
                   static config = { name: 'Slider' };
                   mounted() {
                     this.$warn('slider.off', 'Off.');
                     this.$error('slider.failed', 'Failed.', new Error('why'));
                   }
                 }`,
          options: v4,
        },
        // v4 keeps $services — only its two switches are gone.
        {
          code: `class Slider extends Base {
                   mounted() {
                     this.$services.ticked.start();
                     this.$services.scrolled.stop();
                   }
                 }`,
          options: v4,
        },
        {
          code: `class Slider extends Base {
                   mounted() { this.$watchChildren(Item, () => {}); }
                   unmounted() {}
                   static config = { name: 'Slider' };
                 }`,
          options: v4,
        },
        // `updated` on something which is not a component is untouched.
        {
          code: `class Store { updated() {} }`,
          options: v4,
        },
      ],
      invalid: [
        {
          code: `import { Base } from '@studiometa/js-toolkit';
                 class Slider extends Base {
                   mounted() { return this.$children; }
                 }`,
          errors: [{ messageId: 'deprecated' }],
        },
        {
          code: `import { Base } from '@studiometa/js-toolkit';
                 class Slider extends Base {
                   mounted() { return this.$parent; }
                 }`,
          errors: [{ messageId: 'deprecated' }],
        },
        {
          code: `import { Base } from '@studiometa/js-toolkit';
                 class Slider extends Base {
                   mounted() { return this.$root; }
                 }`,
          errors: [{ messageId: 'deprecated' }],
        },
        {
          code: `class Slider extends Base {
                   mounted() { this.$services.enable(); }
                 }`,
          options: v4,
          errors: [{ messageId: 'removed' }],
        },
        {
          code: `class Slider extends Base {
                   onClick() { this.$services.disable(); }
                 }`,
          options: v4,
          errors: [{ messageId: 'removed' }],
        },
        {
          code: `class Slider extends Base {
                   static config = { name: 'Slider' };
                   updated() {}
                 }`,
          options: v4,
          errors: [{ messageId: 'removedMethod' }],
        },
        {
          code: `class Slider extends Base {
                   static config = { name: 'Slider', emits: ['change'] };
                 }`,
          options: v4,
          errors: [{ messageId: 'removedConfig' }],
        },
      ],
    });
  });
});

describe('no-deprecated-properties in v4 mode', () => {
  it('fixes the service switches', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [component(`  onClick() { this.$services.enable('ticked'); }`)],
      invalid: [
        fixed(
          `  onClick() { this.$services.enable('ticked'); }`,
          `  onClick() { this.$services.ticked.start(); }`,
        ),
        fixed(
          `  onClick() { this.$services.disable("scrolled"); }`,
          `  onClick() { this.$services.scrolled.stop(); }`,
        ),
        fixed(
          `  onClick() { this.$services?.enable('ticked'); }`,
          `  onClick() { this.$services?.ticked.start(); }`,
        ),
        fixed(
          `  onClick() { requestAnimationFrame(() => { this.$services.disable('ticked'); }); }`,
          `  onClick() { requestAnimationFrame(() => { this.$services.ticked.stop(); }); }`,
        ),
        // Starting twice is harmless, so `mounted()` can.
        fixed(
          `  mounted() { this.$services.enable('ticked'); }`,
          `  mounted() { this.$services.ticked.start(); }`,
        ),
        // The name is not known, or v4 has no such service.
        reported(`  onClick(name) { this.$services.enable(name); }`),
        reported(`  onClick() { this.$services.enable('loaded'); }`),
        reported(`  onClick() { this.$services.enable('custom'); }`),
        // `enable()` returned a function, `start()` returns nothing.
        reported(`  onClick() { this.stop = this.$services.enable('ticked'); }`),
        reported(`  onClick() { return this.$services.enable('ticked'); }`),
        reported(`  onClick() { const { enable } = this; run(this.$services.enable); }`),
        reported(`  onClick() { this.$services.enable(/* loop */ 'ticked'); }`),
        // `this` is another object here.
        reported(`  onClick() { run(function () { this.$services.enable('ticked'); }); }`),
      ],
    });
  });

  it('does not fix a service stopped while mounting', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [],
      invalid: [
        reported(`  mounted() { this.$services.disable('ticked'); }`, 'stoppedInMounted'),
        reported(
          `  mounted() { this.reset(); }
  reset() { this.clear(); }
  clear() { this.$services.disable('ticked'); }`,
          'stoppedInMounted',
        ),
      ],
    });
  });

  it('removes a bare $update() statement', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [],
      invalid: [
        fixed(
          `  onClick() {
    this.add();
    this.$update();
    this.log();
  }`,
          `  onClick() {
    this.add();
    this.log();
  }`,
        ),
        fixed(`  onClick() { this.add(); this.$update(); }`, `  onClick() { this.add();  }`),
        // The comment is not part of the statement.
        fixed(
          `  onClick() {
    this.$update(); // done
  }`,
          `  onClick() {
     // done
  }`,
        ),
        fixed(
          `  onClick() {
    this.add()
    this.$update()
    this.log()
  }`,
          `  onClick() {
    this.add()
    this.log()
  }`,
        ),
        // Without the statement, `this.add()\\n[1]` is one expression.
        reported(`  onClick() {
    this.add()
    this.$update();
    [1].forEach(run)
  }`),
        // Not in a list of statements.
        reported(`  onClick() { if (this.isOpen) this.$update(); }`),
        reported(`  onClick() { run(() => this.$update()); }`),
        // The result is used.
        reported(`  onClick() { return this.$update(); }`),
        reported(`  onClick() { this.$update().then(run); }`),
        // The class has its own.
        reported(`  $update() {}
  onClick() { this.$update(); }`),
        // The order of the code after it can matter.
        suggested(
          `  async onClick() { await this.$update(); }`,
          'suggestRemoveUpdate',
          `  async onClick() {  }`,
        ),
        {
          code: component(`  updated() {}
  onClick() { this.$update(); }`),
          options: v4,
          errors: [
            { messageId: 'removedMethod', suggestions: [] },
            {
              messageId: 'removed',
              suggestions: [
                {
                  messageId: 'suggestRemoveUpdate',
                  output: component(`  updated() {}
  onClick() {  }`),
                },
              ],
            },
          ],
          output: null,
        },
      ],
    });
  });

  it('suggests what can give another result', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [],
      invalid: [
        suggested(
          `  onClick() { this.$log('a', this); }`,
          'suggestConsoleLog',
          `  onClick() { console.log('a', this); }`,
        ),
        reported(`  onClick() { run(this.$log); }`),
        suggested(
          `  onClick() { this.$terminate(); }`,
          'suggestUnmount',
          `  onClick() { this.$unmount(); }`,
        ),
        suggested(
          `  onClick() { return this.$children.Item.length; }`,
          'suggestQuery',
          `  onClick() { return this.$query('Item').length; }`,
        ),
        suggested(
          `  onClick() { return this.$children['Item']?.[0]; }`,
          'suggestQuery',
          `  onClick() { return this.$query('Item')?.[0]; }`,
        ),
        reported(`  onClick(name) { return this.$children[name]; }`),
        reported(`  onClick() { return this.$children['.item']; }`),
        reported(`  onClick() { const { Item } = this.$children; }`),
        reported(`  onClick() { this.$children.Item = []; }`),
        suggested(
          `  terminated() { this.save(); }`,
          'suggestUnmounted',
          `  unmounted() { this.save(); }`,
          'removedMethod',
        ),
        // The class already has a hook for the unmount.
        reported(
          `  unmounted() {}
  terminated() {}`,
          'removedMethod',
        ),
        reported(
          `  destroyed() {}
  terminated() {}`,
          'removedMethod',
        ),
        reported(`  updated() {}`, 'removedMethod'),
        reported(`  onClick() { this.$parent.close(); }`),
      ],
    });
  });

  it('changes nothing in v3 mode', () => {
    tester.run('no-deprecated-properties', noDeprecatedProperties as any, {
      valid: [
        component(`  onClick() { this.$update(); this.$log('a'); this.$terminate(); }`),
        component(`  terminated() { this.$services.disable('ticked'); }`),
      ],
      invalid: [
        {
          code: component(`  onClick() { return this.$children.Item; }`),
          errors: [{ messageId: 'deprecated', suggestions: [] }],
          output: null,
        },
      ],
    });
  });
});
