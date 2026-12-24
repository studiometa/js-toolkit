import { describe, expect, it } from 'vitest';
import * as barrel from './index.js';
import * as deepmergeModule from './deepmerge.js';
import * as dom from './dom.js';
import * as easings from './easings.js';
import * as escapeModule from './escape.js';
import * as focus from './focus.js';
import * as historyModule from './history.js';
import * as is from './is.js';
import * as load from './load.js';
import * as maths from './maths.js';
import * as memoModule from './memo.js';
import * as noopModule from './noop.js';
import * as randomModule from './random.js';
import * as scrollLockModule from './scroll-lock.js';
import * as scrollToModule from './scrollTo.js';
import * as selectors from './selectors.js';
import * as smoothToModule from './smoothTo.js';
import * as strings from './strings.js';
import * as timing from './timing.js';
import * as transformModule from './transform.js';
import * as transitionModule from './transition.js';
import type { Memo, SmoothTo, SmoothToOptions, SmoothToRecord, SpringOptions } from './index.js';

describe('the utils barrel', () => {
  it('names every runtime export of every module it fronts', () => {
    const expected = [
      ...Object.keys(deepmergeModule),
      ...Object.keys(dom),
      ...Object.keys(easings),
      ...Object.keys(escapeModule),
      ...Object.keys(focus),
      ...Object.keys(historyModule),
      ...Object.keys(is),
      ...Object.keys(load),
      ...Object.keys(maths),
      ...Object.keys(memoModule),
      ...Object.keys(noopModule),
      ...Object.keys(randomModule),
      ...Object.keys(scrollLockModule),
      ...Object.keys(scrollToModule),
      ...Object.keys(selectors),
      ...Object.keys(smoothToModule),
      ...Object.keys(strings),
      ...Object.keys(timing),
      ...Object.keys(transformModule),
      ...Object.keys(transitionModule),
    ].sort();

    expect(Object.keys(barrel).sort()).toEqual(expected);
  });

  it('forwards the types too, which the runtime check cannot see', () => {
    const spring: SpringOptions = { stiffness: 0.2, damping: 0.6, mass: 1 };
    const options: SmoothToOptions = { ...spring, spring: true, precision: 0.01 };
    const value: SmoothTo = barrel.smoothTo(0, options);
    // The record overload returns a type of its own, so a consumer holding what
    // it returns has to be able to name it from the barrel.
    const record: SmoothToRecord<'x' | 'y'> = barrel.smoothTo({ x: 0, y: 0 }, options);
    const upper: Memo<[key: string], string> = barrel.memo((key: string) => key.toUpperCase());

    expect(upper('a')).toBe('A');
    expect(value()).toBe(0);
    expect(record()).toEqual({ x: 0, y: 0 });
    value.destroy();
    record.destroy();
  });

  it('exports nothing the framework barrel also exports', () => {
    expect(Object.keys(barrel)).not.toContain('Base');
    expect(Object.keys(barrel)).not.toContain('registerComponent');
    expect(Object.keys(barrel)).not.toContain('defaultScheduler');
  });
});
