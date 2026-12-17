import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Base, type BaseConfig, type BaseConstructor } from './Base.js';
import { DIAGNOSTICS, type ToolkitDiagnosticDetail } from './diagnostic-contract.js';
import { whenDOMSettled } from './dom-mutations.js';
import { EVENTS } from './events.js';
import { getInstance, getInstances } from './instances.js';
import {
  registerComponent,
  registerComponents,
  registerManifest,
  resetRegistry,
} from './registry.js';
import { defaultScheduler } from './scheduler.js';
import { captureDiagnostics, resetDom, settle, waitFor } from './test/index.js';

/** Positions used to control viewport strategies. */
const OFFSCREEN = 'position:absolute;top:300vh;left:0;width:50px;height:50px';
const ONSCREEN = 'position:absolute;top:0;left:0;width:50px;height:50px';

let counter = 0;

function defineLazy(config: Omit<BaseConfig, 'name'> = {}) {
  counter += 1;
  const name = `Lazy${counter}`;

  class Lazy extends Base {
    static config: BaseConfig = { name, ...config };

    mounts = 0;
    unmounts = 0;

    mounted(): void {
      this.mounts += 1;
    }

    unmounted(): void {
      this.unmounts += 1;
    }
  }

  let imports = 0;
  const load = async () => {
    imports += 1;
    return Lazy;
  };

  return { name, Lazy, load, importCount: () => imports };
}

function defineParent(components: BaseConfig['components']) {
  counter += 1;
  const name = `Parent${counter}`;

  class Parent extends Base {
    static config: BaseConfig = { name, components };
  }

  return { name, Parent };
}

function render(name: string, attributes: Record<string, string> = {}, style = ONSCREEN) {
  const el = document.createElement('div');
  el.setAttribute('data-component', name);
  el.setAttribute('style', style);
  for (const [key, value] of Object.entries(attributes)) {
    el.setAttribute(key, value);
  }
  document.body.append(el);
  return el;
}

/**
 * A bounded quiet period. Waiting for something to arrive is a poll — see the
 * `waitFor` calls below — but an assertion that nothing was imported cannot be
 * polled for, so it keeps a span long enough for the trigger to have fired.
 */
async function quiet(): Promise<void> {
  for (let i = 0; i < 6; i += 1) {
    await settle();
  }
}

afterEach(resetDom);

/** Hold the main thread, as a component with a costly `mounted()` does. */
function busyWait(duration: number): void {
  const end = performance.now() + duration;
  while (performance.now() < end) {
    // Spin: the point is to keep the task running.
  }
}

/** A lazy component which calls `onMount` from its `mounted()` hook. */
function defineProbe(onMount: () => void = () => {}) {
  counter += 1;
  const name = `Probe${counter}`;

  class Probe extends Base {
    static config: BaseConfig = { name };

    mounted(): void {
      onMount();
    }
  }

  return { name, Probe, load: async () => Probe };
}

/** A promise the test resolves, standing in for a module still downloading. */
function defineGate() {
  let release = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  return { gate, release };
}

/**
 * Let every microtask queued so far run, and the ones they queue, without
 * letting a task run. A mount that happens here happens in the continuation of
 * the import, inside the task that resolved it.
 */
async function drainMicrotasks(): Promise<void> {
  for (let i = 0; i < 20; i += 1) {
    await Promise.resolve();
  }
}

/**
 * Count the timer tasks which run while it is started. Two reads in one task
 * read the same value; two reads with a task boundary between them read
 * different values, because a timer due during a busy task runs before the
 * next background turn — the background lane is the lowest priority there is.
 * A timer, not a message: a message loop would never let a background task
 * run, and the nesting clamp keeps this one from spinning.
 */
function countTasks() {
  let count = 0;
  let handle = 0;
  const tick = () => {
    count += 1;
    handle = window.setTimeout(tick, 0);
  };
  handle = window.setTimeout(tick, 0);
  return {
    read: () => count,
    stop: () => window.clearTimeout(handle),
  };
}

describe('registerManifest', () => {
  it('imports and mounts a component declared before the manifest', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name);
    await settle();

    expect(getInstance(el, name)).toBeUndefined();

    registerManifest({ [name]: load });
    await settle();

    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('imports and mounts a component inserted after the manifest', async () => {
    const { name, load } = defineLazy();
    registerManifest({ [name]: load });
    await settle();

    const el = render(name);
    await settle();

    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('imports the module once for every element declaring the token', async () => {
    const { name, load, importCount } = defineLazy();
    const first = render(name);
    const second = render(name);
    registerManifest({ [name]: load });
    await settle();

    expect(importCount()).toBe(1);
    expect(getInstance(first, name)?.$isMounted).toBe(true);
    expect(getInstance(second, name)?.$isMounted).toBe(true);
  });

  it('imports nothing when no element declares the token', async () => {
    const { name, load, importCount } = defineLazy();
    registerManifest({ [name]: load });
    await settle();

    expect(importCount()).toBe(0);
  });

  it('resolves the class from a module namespace, by name or by default', async () => {
    const named = defineLazy();
    const fallback = defineLazy();
    const namedEl = render(named.name);
    const defaultEl = render(fallback.name);

    registerManifest({
      [named.name]: async () => ({ [named.name]: named.Lazy, other: 1 }),
      [fallback.name]: async () => ({ default: fallback.Lazy }),
    });
    await settle();

    expect(getInstance(namedEl, named.name)?.$isMounted).toBe(true);
    expect(getInstance(defaultEl, fallback.name)?.$isMounted).toBe(true);
  });
});

describe('a lazy declaration before its class arrives', () => {
  it('has no instance, so page-wide and component-scoped lookups miss it', async () => {
    const { name, load } = defineLazy();
    const el = render(name, {}, OFFSCREEN);
    registerManifest({ [name]: { load, mountStrategy: 'visible' } });
    await quiet();

    expect(getInstance(el, name)).toBeUndefined();
    expect(getInstances(name)).toEqual([]);

    el.setAttribute('style', ONSCREEN);
    await waitFor(() => getInstances(name).length > 0);

    expect(getInstances(name)).toHaveLength(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('is dropped when its token is removed before the trigger fires', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, {}, OFFSCREEN);
    registerManifest({ [name]: { load, mountStrategy: 'visible' } });
    await quiet();

    el.removeAttribute('data-component');
    await settle();
    el.setAttribute('style', ONSCREEN);
    await quiet();

    expect(importCount()).toBe(0);
  });

  it('drops its parameterized trigger when the element leaves, and re-establishes it on return', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, {}, OFFSCREEN);
    registerManifest({ [name]: { load, mountStrategy: 'visible:200px' } });
    await quiet();

    el.remove();
    el.setAttribute('style', ONSCREEN);
    await quiet();

    expect(importCount()).toBe(0);

    document.body.append(el);
    await waitFor(() => importCount() > 0);

    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });
});

describe('the strategy that triggers the import', () => {
  it('takes a parameterized entry default, standing in for the class config', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, {}, OFFSCREEN);
    registerManifest({ [name]: { load, mountStrategy: 'visible:200px 0px' } });
    await quiet();

    expect(importCount()).toBe(0);

    el.setAttribute('style', ONSCREEN);
    await waitFor(() => importCount() > 0);

    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('lets the element data-mount win over the entry default', async () => {
    const { name, load, importCount } = defineLazy();
    // Keep the element away from the pointer because `pointerenter` counts as interaction.
    const el = render(name, { 'data-mount': 'interaction' }, OFFSCREEN);
    registerManifest({ [name]: { load, mountStrategy: 'visible' } });
    await quiet();

    expect(importCount()).toBe(0);

    el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await settle();

    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  // An invalid strategy is reported and kept inert by the one scheduling path
  // `mount-strategies.spec.ts` covers on a registered class. What is lazy here
  // is that nothing is downloaded for a trigger which never fires.
  it('imports nothing for an invalid trigger, and imports when data-mount is corrected', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, { 'data-mount': 'eagre' });
    const log = captureDiagnostics(el);
    registerManifest({ [name]: load });
    await waitFor(() => log.entries.length > 0);

    expect(importCount()).toBe(0);
    expect(getInstance(el, name)).toBeUndefined();
    expect(log.entries).toHaveLength(1);
    expect(log.entries[0].code).toBe(DIAGNOSTICS.component.invalidMountStrategy);
    log.stop();

    el.setAttribute('data-mount', 'eager');
    await settle();
    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('imports on a media query which matches while its trigger is being applied', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name);
    registerManifest({ [name]: { load, mountStrategy: 'media:(min-width: 1px)' } });
    await waitFor(() => getInstance(el, name)?.$isMounted);

    expect(importCount()).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('imports nothing while the media query does not match', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, { 'data-mount': 'media:(max-width: 1px)' });
    registerManifest({ [name]: load });
    await quiet();

    expect(importCount()).toBe(0);
    expect(getInstance(el, name)).toBeUndefined();
  });

  it('hands a parameterized reversible override to the registry after the import', async () => {
    const { name, load, importCount } = defineLazy();
    const el = render(name, { 'data-mount': 'in-view:200px 0px' }, OFFSCREEN);
    registerManifest({ [name]: load });
    await quiet();

    expect(importCount()).toBe(0);

    el.setAttribute('style', ONSCREEN);
    const instance = await waitFor(() => getInstance(el, name));

    expect(importCount()).toBe(1);
    expect(instance?.$isMounted).toBe(true);

    el.setAttribute('style', OFFSCREEN);
    await waitFor(() => instance?.$isMounted === false);

    expect(instance?.$isMounted).toBe(false);
    el.setAttribute('style', ONSCREEN);
    await waitFor(() => instance?.$isMounted === true);

    expect(importCount()).toBe(1);
    expect(instance?.$isMounted).toBe(true);
  });

  // A one-shot condition cannot fire twice, so the registry mounts on the
  // import which proves it was satisfied. A reversible one must not take that
  // shortcut: reversibility is read from the strategy grammar, not from a
  // list of names kept beside it.
  it('waits for a reversible condition again when it stopped holding during the import', async () => {
    const { name, Lazy } = defineLazy();
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const el = render(name, { 'data-mount': 'in-view' }, ONSCREEN);
    registerManifest({
      [name]: async () => {
        await gate;
        return Lazy;
      },
    });
    await quiet();

    el.setAttribute('style', OFFSCREEN);
    await quiet();
    release();
    await quiet();

    expect(getInstance(el, name)).toBeUndefined();

    el.setAttribute('style', ONSCREEN);
    await waitFor(() => getInstance(el, name)?.$isMounted);

    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });
});

describe('whenDOMSettled and a lazy component', () => {
  it('waits for an eager import, its registration and its mount', async () => {
    const { name, load } = defineLazy();
    registerManifest({ [name]: load });
    await settle();

    const el = render(name);
    await whenDOMSettled();

    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('does not wait for a conditional trigger', async () => {
    const { name, load, importCount } = defineLazy();
    registerManifest({ [name]: { load, mountStrategy: 'visible' } });
    await settle();

    render(name, {}, OFFSCREEN);
    await whenDOMSettled();

    expect(importCount()).toBe(0);
  });
});

/**
 * An eager lazy component mounts like any eager component: one background
 * task per element, inside the scheduler's 5 ms slices. Mounting it from the
 * import's continuation instead would put every module that resolves in the
 * same task — preloaded chunks resolve together — into one long task.
 */
describe('an eager lazy component once its module resolves', () => {
  it('mounts in the background lane, not in the continuation of its import', async () => {
    const phases: string[] = [];
    const { name, Probe } = defineProbe(() => phases.push(defaultScheduler.phase));
    const { gate, release } = defineGate();
    const el = render(name);
    let imports = 0;
    registerManifest({
      [name]: async () => {
        imports += 1;
        await gate;
        return Probe;
      },
    });
    await waitFor(() => imports > 0);

    release();
    await drainMicrotasks();

    expect(getInstance(el, name)).toBeUndefined();

    await whenDOMSettled();

    expect(getInstance(el, name)?.$isMounted).toBe(true);
    expect(phases).toEqual(['background']);
  });

  it('mounts components whose modules resolve together in separate tasks', async () => {
    const tasks = countTasks();
    const { gate, release } = defineGate();
    const seen: number[] = [];
    const entries: Record<string, () => Promise<unknown>> = {};
    for (let i = 0; i < 4; i += 1) {
      // 10 ms is twice the background slice, so no turn can hold two mounts.
      const { name, Probe } = defineProbe(() => {
        seen.push(tasks.read());
        busyWait(10);
      });
      render(name);
      entries[name] = async () => {
        await gate;
        return Probe;
      };
    }
    registerManifest(entries);
    await settle();

    release();
    await whenDOMSettled();
    tasks.stop();

    expect(seen).toHaveLength(4);
    expect(new Set(seen).size).toBe(4);
  });

  it('does not mount an element removed before its turn', async () => {
    const mounted = vi.fn();
    const { name, Probe } = defineProbe(mounted);
    const { gate, release } = defineGate();
    const el = render(name);
    registerManifest({
      [name]: async () => {
        await gate;
        return Probe;
      },
    });
    await settle();

    release();
    await drainMicrotasks();
    el.remove();
    await whenDOMSettled();

    expect(mounted).not.toHaveBeenCalled();
    expect(getInstance(el, name)).toBeUndefined();
  });

  it('does not mount a declaration withdrawn before its turn', async () => {
    const mounted = vi.fn();
    const { name, Probe } = defineProbe(mounted);
    const { gate, release } = defineGate();
    const el = render(name);
    registerManifest({
      [name]: async () => {
        await gate;
        return Probe;
      },
    });
    await settle();

    release();
    await drainMicrotasks();
    el.setAttribute('data-component', 'Unregistered');
    await whenDOMSettled();

    expect(mounted).not.toHaveBeenCalled();
    expect(getInstance(el, name)).toBeUndefined();
  });

  // A one-shot condition is proved by the import, so it mounts once its class
  // registers, without waiting for the condition a second time.
  it('still mounts a fired one-shot trigger as soon as its class registers', async () => {
    const phases: string[] = [];
    const { name, Probe } = defineProbe(() => phases.push(defaultScheduler.phase));
    const { gate, release } = defineGate();
    // Keep the element away from the pointer because `pointerenter` counts as interaction.
    const el = render(name, { 'data-mount': 'interaction' }, OFFSCREEN);
    registerManifest({
      [name]: async () => {
        await gate;
        return Probe;
      },
    });
    await settle();
    el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));

    release();
    await drainMicrotasks();
    await whenDOMSettled();

    expect(getInstance(el, name)?.$isMounted).toBe(true);
    // In the reconciliation of the element, which the class's scan queued.
    expect(phases).toEqual(['background']);
  });
});

/**
 * A registration call reconciles every element that declares one of its
 * names. It finds them with one document query for the whole call, not one
 * per name: a manifest built from a glob holds every component of a site.
 * The query runs in the background lane, after the call has returned.
 */
describe('registering several names at once', () => {
  it('queries the document once for a whole manifest', async () => {
    const lazies = Array.from({ length: 6 }, () => defineLazy());
    const elements = lazies.map(({ name }) => render(name));
    // One element declaring two of the names is reconciled for both.
    const shared = render(`${lazies[0].name} ${lazies[1].name}`);
    const query = vi.spyOn(document.documentElement, 'querySelectorAll');

    registerManifest(Object.fromEntries(lazies.map(({ name, load }) => [name, load])));
    const queriesOnReturn = query.mock.calls.length;
    await whenDOMSettled();
    const queries = query.mock.calls.length;
    query.mockRestore();

    expect(queriesOnReturn).toBe(0);
    // One for the manifest, and one for the six classes whose modules land
    // together: registrations made before a queued scan runs join it.
    expect(queries).toBe(2);

    for (const [index, { name, importCount }] of lazies.entries()) {
      expect(importCount()).toBe(1);
      expect(getInstance(elements[index], name)?.$isMounted).toBe(true);
    }
    expect(getInstance(shared, lazies[0].name)?.$isMounted).toBe(true);
    expect(getInstance(shared, lazies[1].name)?.$isMounted).toBe(true);
  });

  it('queries the document once for several classes and their families', async () => {
    const lazyChild = defineLazy();
    counter += 1;
    const childName = `Child${counter}`;

    class Child extends Base {
      static config: BaseConfig = { name: childName };
    }

    const parent = defineParent({ [childName]: Child, [lazyChild.name]: lazyChild.load });
    counter += 1;
    const siblingName = `Sibling${counter}`;

    class Sibling extends Base {
      static config: BaseConfig = { name: siblingName };
    }

    const parentEl = render(parent.name);
    const childEl = render(childName);
    const lazyEl = render(lazyChild.name);
    const siblingEl = render(siblingName);
    const query = vi.spyOn(document.documentElement, 'querySelectorAll');

    registerComponents(parent.Parent, Sibling);
    const queriesOnReturn = query.mock.calls.length;
    await whenDOMSettled();
    const queries = query.mock.calls.length;
    query.mockRestore();

    expect(queriesOnReturn).toBe(0);
    // The family's scan, and the lazy child's own once its module lands.
    expect(queries).toBe(2);

    expect(getInstance(parentEl, parent.name)?.$isMounted).toBe(true);
    expect(getInstance(childEl, childName)?.$isMounted).toBe(true);
    expect(getInstance(siblingEl, siblingName)?.$isMounted).toBe(true);
    expect(lazyChild.importCount()).toBe(1);
    expect(getInstance(lazyEl, lazyChild.name)?.$isMounted).toBe(true);
  });
});

/**
 * A lazy module is registered — its family, its option attributes, its scan —
 * in a background task of its own once it lands, not in the continuation of
 * its import: modules which resolve together, as preloaded chunks do, would
 * otherwise register in one microtask checkpoint, which is one task.
 */
describe('registering a lazy module once it lands', () => {
  /**
   * A lazy class whose config is first read by its registration, which then
   * holds the thread for 10 ms — twice the background slice, so no turn can
   * hold two registrations.
   */
  function defineHeavyRegistration(onRegister: () => void) {
    counter += 1;
    const config: BaseConfig = { name: `Heavy${counter}` };
    let registered = false;

    class Heavy extends Base {
      static get config(): BaseConfig {
        if (!registered) {
          registered = true;
          onRegister();
          busyWait(10);
        }
        return config;
      }
    }

    return { name: config.name, Heavy };
  }

  it('registers modules which resolve together in separate tasks', async () => {
    const tasks = countTasks();
    const { gate, release } = defineGate();
    const seen: number[] = [];
    const phases: string[] = [];
    const entries: Record<string, () => Promise<unknown>> = {};
    const elements: [HTMLElement, string][] = [];
    for (let i = 0; i < 4; i += 1) {
      const { name, Heavy } = defineHeavyRegistration(() => {
        seen.push(tasks.read());
        phases.push(defaultScheduler.phase);
      });
      elements.push([render(name), name]);
      entries[name] = async () => {
        await gate;
        return Heavy;
      };
    }
    registerManifest(entries);
    await settle();

    release();
    await whenDOMSettled();
    tasks.stop();

    expect(seen).toHaveLength(4);
    expect(new Set(seen).size).toBe(4);
    expect(phases).toEqual(['background', 'background', 'background', 'background']);
    for (const [el, name] of elements) {
      expect(getInstance(el, name)?.$isMounted).toBe(true);
    }
  });

  it('is awaited by whenDOMSettled()', async () => {
    let registrations = 0;
    const { name, Heavy } = defineHeavyRegistration(() => {
      registrations += 1;
    });
    const { gate, release } = defineGate();
    const el = render(name);
    registerManifest({
      [name]: async () => {
        await gate;
        return Heavy;
      },
    });
    await settle();

    release();
    await drainMicrotasks();
    // Landed, and not registered yet: the registration waits for its task.
    expect(registrations).toBe(0);

    await whenDOMSettled();

    expect(registrations).toBe(1);
    expect(getInstance(el, name)?.$isMounted).toBe(true);
  });

  it('still reports a module answering to another name', async () => {
    const { Lazy } = defineLazy();
    counter += 1;
    const token = `Alias${counter}`;
    const log = captureDiagnostics();

    registerManifest({ [token]: async () => Lazy });
    render(token);
    await whenDOMSettled();
    log.stop();

    expect(log.codes).toEqual([DIAGNOSTICS.registry.lazyNameMismatch]);
  });
});

/**
 * Registration adds names to the registry and returns. Finding the elements
 * which declare them and reconciling each runs in the background lane, one
 * element per task, so a page with many components does not reconcile them
 * all in the caller's task — often the evaluation of the app module.
 */
describe('reconciling after a registration', () => {
  it('returns from registerManifest() before any element is reconciled', async () => {
    const lazies = Array.from({ length: 4 }, () => defineLazy());
    const elements = lazies.flatMap(({ name }) => [
      render(name),
      // `media:` decides while the strategy is applied, so a reconciled
      // element would have started its import already.
      render(name, { 'data-mount': 'media:all' }),
      render(name, { 'data-mount': 'interaction' }, OFFSCREEN),
    ]);

    registerManifest(Object.fromEntries(lazies.map(({ name, load }) => [name, load])));
    await drainMicrotasks();

    for (const { importCount } of lazies) {
      expect(importCount()).toBe(0);
    }

    await whenDOMSettled();
    await waitFor(() =>
      lazies.every(({ name }, index) => getInstance(elements[index * 3 + 1], name)),
    );

    for (const [index, { name, importCount }] of lazies.entries()) {
      const [eager, media, interaction] = elements.slice(index * 3, index * 3 + 3);
      expect(importCount()).toBe(1);
      expect(getInstance(eager, name)?.$isMounted).toBe(true);
      expect(getInstance(media, name)?.$isMounted).toBe(true);
      expect(getInstance(interaction, name)).toBeUndefined();
    }
  });

  it('returns from registerComponents() before any element is reconciled', async () => {
    const probes = Array.from({ length: 4 }, () => defineProbe());
    const elements = probes.map(({ name }) => render(name, { 'data-mount': 'media:all' }));

    registerComponents(...probes.map(({ Probe }) => Probe));

    for (const [index, { name }] of probes.entries()) {
      expect(getInstance(elements[index], name)).toBeUndefined();
    }

    await whenDOMSettled();

    for (const [index, { name }] of probes.entries()) {
      expect(getInstance(elements[index], name)?.$isMounted).toBe(true);
    }
  });

  it('does not mount an element removed before its turn', async () => {
    const mounted = vi.fn();
    const { name, Probe } = defineProbe(mounted);
    const lazy = defineLazy();
    const el = render(name, { 'data-mount': 'media:all' });
    const lazyEl = render(lazy.name);

    registerComponent(Probe);
    registerManifest({ [lazy.name]: lazy.load });
    el.remove();
    lazyEl.remove();
    await whenDOMSettled();

    expect(mounted).not.toHaveBeenCalled();
    expect(getInstance(el, name)).toBeUndefined();
    expect(lazy.importCount()).toBe(0);
  });

  it('mounts an element inserted before its turn once', async () => {
    const mounted = vi.fn();
    const { name, Probe } = defineProbe(mounted);
    const before = render(name);

    registerComponent(Probe);
    // Found by the scan and by the mutation processor alike.
    const after = render(name);
    await whenDOMSettled();

    expect(mounted).toHaveBeenCalledTimes(2);
    expect(getInstance(before, name)?.$isMounted).toBe(true);
    expect(getInstance(after, name)?.$isMounted).toBe(true);
  });

  it('reads a declaration changed before its turn', async () => {
    const first = defineProbe();
    const second = defineProbe();
    const el = render(first.name, { 'data-mount': 'media:all' });

    registerComponents(first.Probe, second.Probe);
    el.setAttribute('data-component', second.name);
    await whenDOMSettled();

    expect(getInstance(el, first.name)).toBeUndefined();
    expect(getInstance(el, second.name)?.$isMounted).toBe(true);
  });
});

describe('registerManifest collisions and failures', () => {
  it('ignores a token an eager class already owns', async () => {
    counter += 1;
    const name = `Owned${counter}`;

    class Owned extends Base {
      static config: BaseConfig = { name };
    }

    registerComponent(Owned);
    const log = captureDiagnostics();
    const load = vi.fn();
    registerManifest({ [name]: load });
    const el = render(name);
    await settle();

    expect(load).not.toHaveBeenCalled();
    expect(log.entries).toMatchObject([
      {
        severity: 'warning',
        code: DIAGNOSTICS.registry.conflict,
        message: `"${name}" is already registered; the incoming declaration was ignored.`,
      },
    ]);
    expect(getInstance(el, name)).toBeInstanceOf(Owned);
    log.stop();
  });

  it('ignores a token an earlier manifest already owns', async () => {
    const { name, load, importCount } = defineLazy();
    const later = vi.fn();
    registerManifest({ [name]: load });
    const log = captureDiagnostics();
    registerManifest({ [name]: later });
    render(name);
    await settle();

    expect(importCount()).toBe(1);
    expect(later).not.toHaveBeenCalled();
    expect(log.codes).toEqual([DIAGNOSTICS.registry.conflict]);
    log.stop();
  });

  it('reports an import failure once and leaves the page running', async () => {
    counter += 1;
    const name = `Broken${counter}`;
    const failure = new Error('chunk 404');
    const load = vi.fn(async () => {
      throw failure;
    });

    registerManifest({ [name]: load });
    const first = render(name);
    const second = render(name);
    const elementEvents: CustomEvent<ToolkitDiagnosticDetail>[] = [];
    const documentEvents: CustomEvent<ToolkitDiagnosticDetail>[] = [];
    const windowEvents: CustomEvent<ToolkitDiagnosticDetail>[] = [];
    first.addEventListener(EVENTS.diagnostic, (event) => {
      event.preventDefault();
      elementEvents.push(event as CustomEvent<ToolkitDiagnosticDetail>);
    });
    document.addEventListener(
      EVENTS.diagnostic,
      (event) => documentEvents.push(event as CustomEvent<ToolkitDiagnosticDetail>),
      { once: true },
    );
    window.addEventListener(
      EVENTS.diagnostic,
      (event) => windowEvents.push(event as CustomEvent<ToolkitDiagnosticDetail>),
      { once: true },
    );
    await settle();

    expect(load).toHaveBeenCalledTimes(1);
    expect(elementEvents).toHaveLength(1);
    expect(documentEvents).toEqual(elementEvents);
    expect(windowEvents).toEqual(elementEvents);
    expect(elementEvents[0]).toMatchObject({
      bubbles: true,
      cancelable: true,
      composed: true,
      defaultPrevented: true,
      target: first,
    });
    expect(elementEvents[0].detail).toEqual({
      severity: 'error',
      code: DIAGNOSTICS.component.loadFailed,
      message: `Failed to load component "${name}".`,
      error: failure,
      component: name,
    });
    expect(elementEvents[0].detail.error).toBe(failure);
    expect(getInstance(first, name)).toBeUndefined();
    expect(getInstance(second, name)).toBeUndefined();
  });

  it('reports a module which resolves to no component class', async () => {
    counter += 1;
    const name = `Empty${counter}`;
    const log = captureDiagnostics();

    registerManifest({ [name]: async () => ({ notAClass: 42 }) });
    render(name);
    await settle();
    log.stop();

    expect(log.entries).toHaveLength(1);
    expect(log.entries[0]).toMatchObject({
      severity: 'error',
      code: DIAGNOSTICS.component.loadFailed,
      component: name,
    });
  });

  it('warns when the resolved class does not answer to the declared token', async () => {
    const { name, Lazy } = defineLazy();
    counter += 1;
    const token = `Alias${counter}`;
    const log = captureDiagnostics();

    registerManifest({ [token]: async () => Lazy });
    const el = render(token);
    await settle();

    expect(log.entries).toMatchObject([
      {
        severity: 'warning',
        code: DIAGNOSTICS.registry.lazyNameMismatch,
        message: `"${token}" resolved to a component named "${name}".`,
      },
    ]);
    expect(getInstance(el, name)).toBeUndefined();
    log.stop();
  });
});

describe('a dynamic import declared in config.components', () => {
  it('mounts the child when its element appears, importing nothing before', async () => {
    const child = defineLazy();
    const { Parent } = defineParent({ [child.name]: child.load });

    registerComponent(Parent);
    await settle();

    expect(child.importCount()).toBe(0);

    const el = render(child.name);
    await settle();

    expect(child.importCount()).toBe(1);
    expect(getInstance(el, child.name)?.$isMounted).toBe(true);
  });

  it('registers the class half of a mixed map right away', async () => {
    const lazy = defineLazy();
    counter += 1;
    const eagerName = `Sibling${counter}`;

    class Sibling extends Base {
      static config: BaseConfig = { name: eagerName };
    }

    const { Parent } = defineParent({ [eagerName]: Sibling, [lazy.name]: lazy.load });
    registerComponent(Parent);

    const siblingEl = render(eagerName);
    await settle();

    expect(getInstance(siblingEl, eagerName)).toBeInstanceOf(Sibling);
    expect(lazy.importCount()).toBe(0);

    const lazyEl = render(lazy.name);
    await settle();

    expect(lazy.importCount()).toBe(1);
    expect(getInstance(lazyEl, lazy.name)?.$isMounted).toBe(true);
  });

  it('imports the module once for every element declaring the child', async () => {
    const child = defineLazy();
    const { Parent } = defineParent({ [child.name]: child.load });

    registerComponent(Parent);
    const first = render(child.name);
    const second = render(child.name);
    await settle();

    expect(child.importCount()).toBe(1);
    expect(getInstance(first, child.name)?.$isMounted).toBe(true);
    expect(getInstance(second, child.name)?.$isMounted).toBe(true);
  });

  it('imports once when two parents declare the same child', async () => {
    const child = defineLazy();
    const first = defineParent({ [child.name]: child.load });
    const second = defineParent({ [child.name]: async () => child.Lazy });

    registerComponent(first.Parent);
    registerComponent(second.Parent);
    render(child.name);
    await settle();

    expect(child.importCount()).toBe(1);
  });

  it('lets a manifest declare the parent alone and the parent own its family', async () => {
    const child = defineLazy();
    const { name: parentName, Parent } = defineParent({ [child.name]: child.load });

    let parentImports = 0;
    registerManifest({
      [parentName]: async () => {
        parentImports += 1;
        return Parent;
      },
    });
    await settle();

    const root = document.createElement('div');
    root.setAttribute('data-component', parentName);
    root.setAttribute('style', ONSCREEN);
    const childEl = document.createElement('div');
    childEl.setAttribute('data-component', child.name);
    root.append(childEl);
    document.body.append(root);
    await settle();

    expect(parentImports).toBe(1);
    expect(child.importCount()).toBe(1);
    expect(getInstance(root, parentName)?.$isMounted).toBe(true);
    expect(getInstance(childEl, child.name)?.$isMounted).toBe(true);
  });

  it('honours the element data-mount of a child nobody has imported', async () => {
    const child = defineLazy();
    const { Parent } = defineParent({ [child.name]: child.load });

    registerComponent(Parent);
    const el = render(child.name, { 'data-mount': 'visible' }, OFFSCREEN);
    await quiet();

    expect(child.importCount()).toBe(0);

    el.setAttribute('style', ONSCREEN);
    await waitFor(() => child.importCount() > 0);

    expect(child.importCount()).toBe(1);
    expect(getInstance(el, child.name)?.$isMounted).toBe(true);
  });

  it('reports a value which is neither a class nor an importer', async () => {
    const log = captureDiagnostics();
    counter += 1;
    const childName = `NotAThunk${counter}`;

    const { name: parentName, Parent } = defineParent({
      [childName]: class Detached {} as unknown as never,
    });
    registerComponent(Parent);
    render(childName);
    await settle();

    expect(log.entries).toMatchObject([
      {
        severity: 'warning',
        code: DIAGNOSTICS.component.invalidFamilyDeclaration,
        message: `"${parentName}" declares "${childName}" as neither a component class nor an importer; the declaration was ignored.`,
      },
    ]);
    log.stop();
  });
});

function defineSubclass(Parent: BaseConstructor, components?: BaseConfig['components']) {
  counter += 1;
  const name = `Sub${counter}`;

  class Sub extends Parent {
    static config: BaseConfig = components ? { name, components } : { name };
  }

  return { name, Sub };
}

describe('the family a subclass inherits', () => {
  it('registers a class child its base declared', async () => {
    counter += 1;
    const childName = `Inherited${counter}`;

    class Child extends Base {
      static config: BaseConfig = { name: childName };
    }

    const { Parent } = defineParent({ [childName]: Child });
    const { Sub } = defineSubclass(Parent);

    registerComponent(Sub);
    const el = render(childName);
    await settle();

    expect(getInstance(el, childName)).toBeInstanceOf(Child);
  });

  it('registers a lazy child its base declared', async () => {
    const child = defineLazy();
    const { Parent } = defineParent({ [child.name]: child.load });
    const { Sub } = defineSubclass(Parent);

    registerComponent(Sub);
    const el = render(child.name);
    await settle();

    expect(child.importCount()).toBe(1);
    expect(getInstance(el, child.name)?.$isMounted).toBe(true);
  });

  it('lets a subclass override one key without dropping the rest', async () => {
    const kept = defineLazy();
    const overridden = defineLazy();
    const stale = vi.fn();
    const { Parent } = defineParent({ [kept.name]: kept.load, [overridden.name]: stale });
    const { Sub } = defineSubclass(Parent, { [overridden.name]: overridden.Lazy });

    registerComponent(Sub);
    const keptEl = render(kept.name);
    const overriddenEl = render(overridden.name);
    await settle();

    expect(stale).not.toHaveBeenCalled();
    expect(getInstance(overriddenEl, overridden.name)).toBeInstanceOf(overridden.Lazy);
    expect(kept.importCount()).toBe(1);
    expect(getInstance(keptEl, kept.name)?.$isMounted).toBe(true);
  });

  it('registers a shared family once when the base registers too', async () => {
    const child = defineLazy();
    const { Parent } = defineParent({ [child.name]: child.load });
    const { Sub } = defineSubclass(Parent);
    const log = captureDiagnostics();

    registerComponent(Parent);
    registerComponent(Sub);
    const el = render(child.name);
    await settle();

    expect(log.codes).toEqual([]);
    expect(child.importCount()).toBe(1);
    expect(getInstance(el, child.name)?.$isMounted).toBe(true);
    log.stop();
  });
});

/** The state of a promise once the microtasks queued so far have run. */
async function promiseState(
  promise: Promise<unknown>,
): Promise<'pending' | 'resolved' | 'rejected'> {
  let state: 'pending' | 'resolved' | 'rejected' = 'pending';
  promise.then(
    () => {
      state = 'resolved';
    },
    () => {
      state = 'rejected';
    },
  );
  await drainMicrotasks();
  return state;
}

/**
 * The promise a registration call returns resolves when the work that call
 * started has ended: the document query, the reconciliation of each element it
 * found and every eager mount it scheduled, eager lazy imports included. A
 * conditional strategy is only set up. It never rejects.
 */
describe('the promise a registration call returns', () => {
  it('is typed as a promise of nothing for the three calls', () => {
    expectTypeOf(registerComponent).returns.toEqualTypeOf<Promise<void>>();
    expectTypeOf(registerComponents).returns.toEqualTypeOf<Promise<void>>();
    expectTypeOf(registerManifest).returns.toEqualTypeOf<Promise<void>>();
  });

  it('resolves once the eager lazy entries of a manifest are imported and mounted', async () => {
    const first = defineLazy();
    const second = defineLazy();
    const firstEl = render(first.name);
    const secondEl = render(second.name);

    await registerManifest({ [first.name]: first.load, [second.name]: second.load });

    expect(getInstance(firstEl, first.name)?.$isMounted).toBe(true);
    expect(getInstance(secondEl, second.name)?.$isMounted).toBe(true);
  });

  it('resolves once the eager classes of registerComponents() are mounted', async () => {
    const first = defineProbe();
    const second = defineProbe();
    const firstEl = render(first.name);
    const secondEl = render(second.name);

    await registerComponents(first.Probe, second.Probe);

    expect(getInstance(firstEl, first.name)?.$isMounted).toBe(true);
    expect(getInstance(secondEl, second.name)?.$isMounted).toBe(true);
  });

  it('covers the family a class registers', async () => {
    const child = defineProbe();
    const lazyChild = defineLazy();
    const { name, Parent } = defineParent({
      [child.name]: child.Probe,
      [lazyChild.name]: lazyChild.load,
    });
    const parentEl = render(name);
    const childEl = render(child.name);
    const lazyEl = render(lazyChild.name);

    await registerComponent(Parent);

    expect(getInstance(parentEl, name)?.$isMounted).toBe(true);
    expect(getInstance(childEl, child.name)?.$isMounted).toBe(true);
    expect(getInstance(lazyEl, lazyChild.name)?.$isMounted).toBe(true);
  });

  it('does not wait for a conditional strategy that never fires', async () => {
    const visible = defineLazy();
    const interaction = defineProbe();
    const visibleEl = render(visible.name, { 'data-mount': 'visible' }, OFFSCREEN);
    const interactionEl = render(interaction.name, { 'data-mount': 'interaction' }, OFFSCREEN);

    await Promise.all([
      registerManifest({ [visible.name]: visible.load }),
      registerComponent(interaction.Probe),
    ]);

    expect(visible.importCount()).toBe(0);
    expect(getInstance(visibleEl, visible.name)).toBeUndefined();
    expect(getInstance(interactionEl, interaction.name)).toBeUndefined();
  });

  it('resolves, and does not reject, when an import fails', async () => {
    counter += 1;
    const name = `Broken${counter}`;
    const el = render(name);
    const log = captureDiagnostics();

    const registered = registerManifest({
      [name]: async () => {
        throw new Error('chunk 404');
      },
    });
    const outcome = await registered.then(
      () => 'resolved',
      () => 'rejected',
    );
    log.stop();

    expect(outcome).toBe('resolved');
    expect(log.entries).toHaveLength(1);
    expect(log.entries[0]).toMatchObject({
      code: DIAGNOSTICS.component.loadFailed,
      component: name,
    });
    expect(getInstance(el, name)).toBeUndefined();
  });

  it('resolves when a module resolves to no component class', async () => {
    counter += 1;
    const name = `Empty${counter}`;
    render(name);
    const log = captureDiagnostics();

    await registerManifest({ [name]: async () => ({ notAClass: 42 }) });
    log.stop();

    expect(log.entries).toHaveLength(1);
    expect(log.entries[0]).toMatchObject({ code: DIAGNOSTICS.component.loadFailed });
  });

  it('resolves when a mount throws, and reports the failure as before', async () => {
    const { name, Probe } = defineProbe(() => {
      throw new Error('broken mount');
    });
    render(name);
    const log = captureDiagnostics();

    const outcome = await registerComponent(Probe).then(
      () => 'resolved',
      () => 'rejected',
    );
    log.stop();

    expect(outcome).toBe('resolved');
    expect(log.entries.length).toBeGreaterThan(0);
  });

  it('does not wait for the never-settling import of another call', async () => {
    const own = defineLazy();
    const other = defineLazy();
    const { gate, release } = defineGate();
    const ownEl = render(own.name);
    render(other.name);

    // Called back to back, both calls join the same queued document scan.
    const registered = registerManifest({ [own.name]: own.load });
    const stuck = registerManifest({
      [other.name]: async () => {
        await gate;
        return other.Lazy;
      },
    });

    await registered;

    expect(getInstance(ownEl, own.name)?.$isMounted).toBe(true);
    expect(await promiseState(stuck)).toBe('pending');

    release();
    await stuck;
  });

  it('does not wait for elements inserted after the call', async () => {
    const { gate, release } = defineGate();
    const lazy = defineLazy();
    const { name, Probe } = defineProbe();
    const el = render(name);

    const registered = registerComponents(Probe);
    await registerManifest({
      [lazy.name]: async () => {
        await gate;
        return lazy.Lazy;
      },
    });
    // An eager lazy element inserted later is the mutation observer's work.
    render(lazy.name);
    await registered;

    expect(getInstance(el, name)?.$isMounted).toBe(true);
    release();
    await whenDOMSettled();
  });

  // The import is the caller's own `load()`: the call waits for it, as
  // `whenDOMSettled()` does, and resolves once it settles either way.
  it('stays pending while its own eager import has not settled', async () => {
    const lazy = defineLazy();
    const { gate, release } = defineGate();
    const el = render(lazy.name);

    const registered = registerManifest({
      [lazy.name]: async () => {
        await gate;
        return lazy.Lazy;
      },
    });
    await quiet();

    expect(await promiseState(registered)).toBe('pending');

    release();
    await registered;

    expect(getInstance(el, lazy.name)?.$isMounted).toBe(true);
  });

  it('resolves when an element is removed before its turn', async () => {
    const mounted = vi.fn();
    const { name, Probe } = defineProbe(mounted);
    const lazy = defineLazy();
    const el = render(name);
    const lazyEl = render(lazy.name);

    const registered = Promise.all([
      registerComponent(Probe),
      registerManifest({ [lazy.name]: lazy.load }),
    ]);
    el.remove();
    lazyEl.remove();
    await registered;

    expect(mounted).not.toHaveBeenCalled();
    expect(lazy.importCount()).toBe(0);
  });

  it('resolves at once for a call that adds nothing new', async () => {
    const { name, Probe } = defineProbe();
    render(name);
    await registerComponent(Probe);

    expect(await promiseState(registerComponent(Probe))).toBe('resolved');
    expect(await promiseState(registerComponents())).toBe('resolved');
    expect(await promiseState(registerManifest({}))).toBe('resolved');
  });

  it('is resolved by resetRegistry() while its work is pending', async () => {
    const lazy = defineLazy();
    const { gate, release } = defineGate();
    render(lazy.name);

    const registered = registerManifest({
      [lazy.name]: async () => {
        await gate;
        return lazy.Lazy;
      },
    });
    await quiet();
    expect(await promiseState(registered)).toBe('pending');

    resetRegistry();

    expect(await promiseState(registered)).toBe('resolved');
    release();
    await whenDOMSettled();
  });

  it('does not register a module that lands after resetRegistry()', async () => {
    const lazy = defineLazy();
    const { gate, release } = defineGate();
    const el = render(lazy.name);

    void registerManifest({
      [lazy.name]: async () => {
        await gate;
        return lazy.Lazy;
      },
    });
    await quiet();

    resetRegistry();
    release();
    await whenDOMSettled();

    expect(getInstance(el, lazy.name)).toBeUndefined();
  });
});
