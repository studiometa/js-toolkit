import { describe, it } from 'vitest';
import { tester } from '../utils/rule-tester.ts';
import { noRemovedImports } from './no-removed-imports.ts';

describe('no-removed-imports', () => {
  it('passes and fails correctly', () => {
    tester.run('no-removed-imports', noRemovedImports as any, {
      valid: [
        `import { Base, registerComponent, withRaf, createGroup } from '@studiometa/js-toolkit';`,
        `import { withScroll } from '@studiometa/js-toolkit/withScroll';`,
        // Another package can use the same names.
        `import { createApp } from 'vue'; createApp({});`,
        `import { withGroup } from './decorators.js';`,
        `import { createApp } from '@studiometa/js-toolkit-extras';`,
        `function createApp() {} createApp();`,
        // The local name does not matter, the imported one does.
        `import { registerComponent as createApp } from '@studiometa/js-toolkit';`,
        `export { createApp };  const createApp = 1;`,
        `import '@studiometa/js-toolkit';`,
      ],
      invalid: [
        {
          code: `import { Base, createApp } from '@studiometa/js-toolkit'; createApp(App);`,
          errors: [{ messageId: 'removedImport' }],
        },
        {
          code: `import { createApp as start } from '@studiometa/js-toolkit';`,
          errors: [{ messageId: 'removedImport' }],
        },
        {
          code: `import { withExtraConfig, withGroup } from '@studiometa/js-toolkit';`,
          errors: [{ messageId: 'removedImport' }, { messageId: 'removedImport' }],
        },
        {
          code: `import { withMountWhenInView } from '@studiometa/js-toolkit/withMountWhenInView';`,
          errors: [{ messageId: 'removedImport' }],
        },
        {
          code: `import { withMountOnMediaQuery, withMountWhenPrefersMotion } from '@studiometa/js-toolkit';`,
          errors: [{ messageId: 'removedImport' }, { messageId: 'removedImport' }],
        },
        {
          code: `import {
            importOnInteraction,
            importOnMediaQuery,
            importWhenIdle,
            importWhenPrefersMotion,
            importWhenVisible,
          } from '@studiometa/js-toolkit';`,
          errors: Array.from({ length: 5 }, () => ({ messageId: 'removedImport' })),
        },
        {
          code: `export { createApp } from '@studiometa/js-toolkit';`,
          errors: [{ messageId: 'removedImport' }],
        },
      ],
    });
  });
});
