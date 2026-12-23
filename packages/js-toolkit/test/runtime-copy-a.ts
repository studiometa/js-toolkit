import { isBaseConstructor } from '../src/component-brand.js';
import * as copy from '../src/index.js';
import { onEscape } from '../src/utils/escape.js';

const key = Symbol.for('@studiometa/js-toolkit/test/copy-a');
(globalThis as unknown as Record<PropertyKey, unknown>)[key] = {
  ...copy,
  isBaseConstructor,
  onEscape,
};
globalThis.dispatchEvent(new Event('@studiometa/js-toolkit/test/copy-ready'));
