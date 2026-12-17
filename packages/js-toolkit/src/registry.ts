import {
  declaresBoolean,
  resolveConfig,
  type BaseConstructor,
  type ComponentImporter,
} from './Base.js';
import {
  COMPONENT_ATTRIBUTE,
  isComponentAttribute,
  isOptionAttribute,
  MOUNT_ATTRIBUTE,
  negatedOptionAttributeFor,
  optionAttributeFor,
  rememberPreviousValue,
} from './attributes.js';
import { isBaseConstructor } from './component-brand.js';
import {
  componentTokens,
  hasComponentAttribute,
  hasResponsiveComponentAttribute,
} from './component-declarations.js';
import { reportDiagnostic, warnOnce } from './diagnostics.js';
import {
  registerDOMOptionAttributes,
  setDOMMutationProcessor,
  trackDOMLifecycleWork,
  type DOMMutationRecord,
} from './dom-mutations.js';
import {
  applyMountStrategy,
  mountStrategyBehaviour,
  type MountStrategy,
  type MountStrategyHooks,
} from './mount-strategies.js';
import { INSTANCES } from './protocol-symbols.js';
import {
  checkResponsiveAttributes,
  observeResponsiveAttribute,
  responsiveAttributeNames,
  watchBreakpoint,
  withActiveBreakpoint,
} from './responsive-options.js';
import { defaultScheduler, type ScheduledTask } from './scheduler.js';
import { getSharedRuntimeSlot } from './shared-runtime.js';
import { onBreakpointsReplaced } from './services/breakpoint.js';
import { selectorFor } from './utils/selectors.js';

// Register exact responsive component attribute names with the shared observer filter.
observeResponsiveAttribute(COMPONENT_ATTRIBUTE);

export type { ComponentImporter };

/** A lazy component importer and its optional pre-load mount strategy. */
export interface ComponentManifestEntry {
  load: ComponentImporter;
  mountStrategy?: MountStrategy;
}

/** `data-component` tokens mapped to the lazy entry which resolves them. */
export type ComponentManifest = Record<string, ComponentImporter | ComponentManifestEntry>;

/**
 * The half of the registry which answers for a name. A class mounts on its
 * strategy; an entry imports on the same one, then registers a class.
 */
type ComponentSource = BaseConstructor | ComponentManifestEntry;

/**
 * A controller's lifetime.
 *
 * `live` is the pair's current decision. A spent controller is an import
 * trigger which has fired: it stays in the map as the memory that its
 * condition was satisfied, so the controller replacing it once the class
 * lands does not wait for the very same condition a second time. `disposed`
 * is set before teardown, so a callback a strategy already queued cannot act
 * through a controller which is gone.
 */
type PairState = 'live' | 'spent' | 'disposed';

/**
 * One element/component pair, scheduled once whichever half of the registry
 * owns its name. The hooks handed to the strategy either mount the class or
 * import the module; everything else — precedence, replacement, teardown,
 * settlement — is the same algorithm.
 */
interface PairController {
  dispose(): void;
  /** DOM settlement waits for an eager mount or import, never for a condition. */
  eager: boolean;
  /** The registration calls waiting for this pair's eager work. */
  trackers: ReadonlySet<RegistrationTracker>;
  /** The eager mount or import trigger the strategy posted. */
  work?: Promise<unknown>;
  source: ComponentSource;
  state: PairState;
  strategy: string;
}

interface RegistryRuntimeState {
  registry: Map<string, BaseConstructor>;
  controllers: WeakMap<Element, Map<string, PairController>>;
  manifest: Map<string, ComponentManifestEntry>;
  imports: Map<string, Promise<void>>;
  responsiveElements: Set<HTMLElement>;
  unwatchBreakpoints: (() => void) | null;
  responsiveTask: ScheduledTask<void> | null;
  pendingResponsiveElements: Set<HTMLElement>;
  isReplacementListenerAttached: boolean;
}

// Revision 2: both halves share one controller map, so a copy still keeping
// its import triggers in a second one cannot share this layout.
const registryState = /* @__PURE__ */ getSharedRuntimeSlot<RegistryRuntimeState>(
  'registry',
  2,
  () => ({
    registry: new Map(),
    controllers: new WeakMap(),
    manifest: new Map(),
    imports: new Map(),
    responsiveElements: new Set(),
    unwatchBreakpoints: null,
    responsiveTask: null,
    pendingResponsiveElements: new Set(),
    isReplacementListenerAttached: false,
  }),
);
const { registry, controllers, manifest, imports, responsiveElements } = registryState;

/** Distinguish an unbranded class from a callable importer. */
function isClassLike(value: (...args: never[]) => unknown): boolean {
  return Object.getOwnPropertyDescriptor(value, 'prototype')?.writable === false;
}

/** Register classes and lazy importers from the merged `config.components`. */
function registerFamily(ComponentClass: BaseConstructor): void {
  const { name, components } = resolveConfig(ComponentClass);
  for (const [childName, Child] of Object.entries(components ?? {})) {
    if (isBaseConstructor(Child)) {
      // Joins the open batch: the outer call's promise covers it.
      void registerComponent(Child);
    } else if (typeof Child === 'function' && !isClassLike(Child)) {
      registerLazyChild(childName, Child);
    } else {
      warnOnce(
        ComponentClass,
        childName,
        'component.invalid-family-declaration',
        `"${name}" declares "${childName}" as neither a component class nor an importer; the declaration was ignored.`,
        { component: name },
      );
    }
  }
}

/** Register a lazy child without loading it. The first declaration wins. */
function registerLazyChild(name: string, load: ComponentImporter): void {
  if (registry.has(name) || manifest.has(name)) {
    return;
  }
  manifest.set(name, { load });
  setDOMMutationProcessor(processMutations);
  scanName(name);
}

function declaresComponent(el: Element, name: string): boolean {
  return componentTokens(el).has(name);
}

/** Connected elements whose declarations need a breakpoint crossing. */
function syncResponsiveElement(el: HTMLElement): void {
  if (el.isConnected && hasResponsiveComponentAttribute(el)) {
    responsiveElements.add(el);
    registryState.unwatchBreakpoints ??= watchBreakpoint(() => {
      scheduleResponsiveReconciliation(responsiveElements);
    });
    return;
  }

  responsiveElements.delete(el);
  if (responsiveElements.size === 0) {
    registryState.unwatchBreakpoints?.();
    registryState.unwatchBreakpoints = null;
  }
}

/** Coalesce responsive reconciliation in the background lifecycle queue. */
function scheduleResponsiveReconciliation(elements: Iterable<HTMLElement>): void {
  for (const el of elements) {
    registryState.pendingResponsiveElements.add(el);
  }
  if (registryState.responsiveTask || registryState.pendingResponsiveElements.size === 0) {
    return;
  }

  const task = defaultScheduler.background(() => {
    const batch = registryState.pendingResponsiveElements;
    registryState.pendingResponsiveElements = new Set();
    withActiveBreakpoint(() => {
      for (const el of batch) {
        if (el.isConnected) {
          reconcileElement(el);
        } else {
          syncResponsiveElement(el);
        }
      }
    });
  });
  registryState.responsiveTask = task;
  trackDOMLifecycleWork(task.promise);
  const finished = () => {
    registryState.responsiveTask = null;
    scheduleResponsiveReconciliation([]);
  };
  void task.promise.then(finished, finished);
}

if (!registryState.isReplacementListenerAttached) {
  registryState.isReplacementListenerAttached = true;
  onBreakpointsReplaced(() => {
    const candidates = new Set(responsiveElements);
    const selector = responsiveAttributeNames(COMPONENT_ATTRIBUTE)
      .map((attribute) => `[${CSS.escape(attribute)}]`)
      .join(',');
    if (selector) {
      for (const el of document.querySelectorAll<HTMLElement>(selector)) {
        candidates.add(el);
      }
    }
    scheduleResponsiveReconciliation(candidates);
  });
}

/**
 * Register a component and its merged family, then queue the scan of the
 * elements declaring them in the background lane: the call returns before any
 * element is reconciled. The promise resolves once this call's own work has
 * ended — the scan, each reconciliation and the eager mounts and imports of
 * its names — and never rejects. Conditional strategies are not awaited.
 *
 * The name comes from the merged config, like the instance's `$id` and the
 * `INSTANCES` map key it publishes itself under: a subclass which extends a
 * component with extra config and forgets to rename would otherwise register
 * under `undefined` instead of colliding with the name it inherited.
 * @link https://js-toolkit-v4.studiometa.dev/api/registry/registerComponent.html
 */
export function registerComponent(ComponentClass: BaseConstructor): Promise<void> {
  return batchScans(() => addComponent(ComponentClass));
}

/** Register a class and its family; the names it adds are scanned by the caller's batch. */
function addComponent(ComponentClass: BaseConstructor): void {
  const { name } = resolveConfig(ComponentClass);
  if (registry.has(name)) {
    if (registry.get(name) !== ComponentClass) {
      warnOnce(
        ComponentClass,
        name,
        'registry.conflict',
        `"${name}" is already registered; the incoming declaration was ignored.`,
        { component: name },
      );
    }
    return;
  }
  registry.set(name, ComponentClass);
  manifest.delete(name);

  registerFamily(ComponentClass);

  registerDOMOptionAttributes(optionAttributes(ComponentClass));
  setDOMMutationProcessor(processMutations);
  scanName(name);
}

/**
 * Register several classes in one call, scanned once. Resolves like `registerComponent()`.
 * @link https://js-toolkit-v4.studiometa.dev/api/registry/registerComponents.html
 */
export function registerComponents(...classes: BaseConstructor[]): Promise<void> {
  return batchScans(() => {
    for (const ComponentClass of classes) {
      addComponent(ComponentClass);
    }
  });
}

/**
 * Register lazy component entries. Element `data-mount` overrides the entry strategy; unloaded components have no instance.
 * The promise resolves once the eager entries this call found are imported, registered and mounted; it never rejects.
 * @link https://js-toolkit-v4.studiometa.dev/api/registry/registerManifest.html
 */
export function registerManifest(entries: ComponentManifest): Promise<void> {
  return batchScans(() => addManifestEntries(entries));
}

function addManifestEntries(entries: ComponentManifest): void {
  const added: string[] = [];

  for (const [name, entry] of Object.entries(entries)) {
    if (registry.has(name) || manifest.has(name)) {
      warnOnce(
        entries,
        name,
        'registry.conflict',
        `"${name}" is already registered; the incoming declaration was ignored.`,
        { component: name },
      );
      continue;
    }
    manifest.set(name, typeof entry === 'function' ? { load: entry } : entry);
    added.push(name);
  }

  if (added.length === 0) {
    return;
  }

  setDOMMutationProcessor(processMutations);
  for (const name of added) {
    scanName(name);
  }
}

/**
 * Drop every registration, so the names a test used are free again.
 *
 * `registerComponent()` has no inverse by design: a page registers once and
 * keeps the registration for as long as it lives. A test suite is the one
 * caller for which that is wrong — the registry is page-wide and it survives
 * `resetDom()`, so a name registered by one spec is still taken in the next
 * one, and the workaround is a counter that mints `Widget-1`, `Widget-2` and
 * tells the reader nothing. This is the escape hatch, re-exported from
 * `@studiometa/js-toolkit/test`; it is not part of a page's vocabulary.
 *
 * **It is coarse on purpose.** A targeted `unregisterComponent(name)` would
 * have to find the elements holding that name's live triggers, and the map
 * from element to controller is a `WeakMap`: it cannot be enumerated, so
 * nothing can walk it to dispose them, and a `querySelectorAll()` sweep would
 * still miss every detached element. Clearing the whole registry works because
 * the mutation-observer path already disposes a controller as its element
 * leaves the DOM — which is why the call belongs *after* `resetDom()`.
 *
 * Two things it therefore does not do. It cannot clear that `WeakMap`, so a
 * controller whose element is still connected keeps its trigger; empty the DOM
 * first. And it does not narrow the attribute filter the shared observer built
 * from the options of everything ever registered — an extra watched attribute
 * costs a reconciliation pass that finds no owner, and nothing more.
 *
 * **Where the call belongs.** Spec files register at module top level, so
 * this in an `afterEach` silently unregisters everything for every later test
 * in the file. Put it in an `afterAll`, or call it and register again straight
 * away:
 *
 * ```ts
 * afterEach(async () => {
 *   await resetDom();
 *   resetRegistry();
 *   registerComponents(Subject, Emitter);
 * });
 * ```
 */
export function resetRegistry(): void {
  registry.clear();
  manifest.clear();
  imports.clear();
  responsiveElements.clear();
  registryState.pendingResponsiveElements.clear();
  registryState.responsiveTask?.cancel();
  registryState.responsiveTask = null;
  registryState.unwatchBreakpoints?.();
  registryState.unwatchBreakpoints = null;
  cancelQueuedScans();
  importTrackers.clear();
  settleAllTrackers();
}

/** Import and register a lazy entry once per name. Failed imports are not retried. */
function importComponent(name: string, target?: Element): Promise<void> {
  const pending = imports.get(name);
  if (pending) {
    return pending;
  }
  const entry = manifest.get(name);
  if (!entry) {
    return Promise.resolve();
  }

  const reportFailure = (error: unknown) => {
    reportDiagnostic('component.load-failed', `Failed to load component "${name}".`, error, {
      component: name,
      target,
    });
  };

  // `resetRegistry()` drops the import from `imports`: a module that lands
  // afterwards belongs to a registry that no longer exists and is ignored,
  // before its task is posted and again when the task runs.
  const isCurrent = () => imports.get(name) === work;
  const work: Promise<void> = Promise.resolve()
    .then(() => entry.load())
    .then((module) => {
      if (!isCurrent()) {
        return;
      }
      // Register in a background task of its own, not in the continuation of
      // the import: modules which resolve together — preloaded chunks do —
      // would otherwise register their families, option attributes and scans
      // in one microtask checkpoint, which is one task. Tracked, so
      // `whenDOMSettled()` waits for a module that has landed, whatever the
      // strategy that imported it.
      const task = defaultScheduler.background(() => {
        if (!isCurrent()) {
          return;
        }
        const trackers = importTrackers.get(name) ?? NO_TRACKERS;
        importTrackers.delete(name);
        withTrackers(trackers, () => {
          try {
            registerImported(name, entry, module, target);
          } catch (error) {
            reportFailure(error);
          }
        });
      });
      trackDOMLifecycleWork(task.promise);
      return task.promise;
    }, reportFailure);

  imports.set(name, work);
  return work;
}

/** Register the class a lazy entry's module resolved to. */
function registerImported(
  name: string,
  entry: ComponentManifestEntry,
  module: unknown,
  target?: Element,
): void {
  const ComponentClass = resolveComponentClass(module, name);
  if (!ComponentClass) {
    throw new TypeError(`"${name}" did not resolve to a component class.`);
  }
  const resolvedName = resolveConfig(ComponentClass).name;
  if (resolvedName !== name) {
    warnOnce(
      entry.load,
      name,
      'registry.lazy-name-mismatch',
      `"${name}" resolved to a component named "${resolvedName}".`,
      { component: name, target },
    );
  }
  manifest.delete(name);
  // Runs with the trackers of the calls waiting for this import in context,
  // so their promises cover the class's scan and mounts too.
  void registerComponent(ComponentClass);
}

/** Resolve a component class from a direct value, named export, or default export. */
function resolveComponentClass(module: unknown, name: string): BaseConstructor | undefined {
  if (isBaseConstructor(module)) {
    return module;
  }
  if (typeof module !== 'object' || module === null) {
    return undefined;
  }
  const exports = module as Record<string, unknown>;
  for (const candidate of [exports[name], exports.default]) {
    if (isBaseConstructor(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

function optionAttributes(ComponentClass: BaseConstructor): string[] {
  const names: string[] = [];
  for (const [name, definition] of Object.entries(resolveConfig(ComponentClass).options ?? {})) {
    const attribute = optionAttributeFor(name);
    names.push(attribute);
    // Register each exact breakpoint-scoped spelling with the observer filter.
    observeResponsiveAttribute(attribute);

    // Only a boolean can be turned off by a bare attribute, so only a boolean
    // costs the observer its negated spellings.
    if (declaresBoolean(definition)) {
      const negated = negatedOptionAttributeFor(name);
      names.push(negated);
      observeResponsiveAttribute(negated);
    }
  }

  return names;
}

/**
 * Resolve strategy precedence: element, then the default declared by whichever
 * half of the registry owns the name, then `eager`. A manifest entry states one
 * for exactly as long as its class cannot be read.
 */
function resolveStrategy(el: Element, source: ComponentSource): string {
  const declared = isBaseConstructor(source)
    ? resolveConfig(source).mountStrategy
    : source.mountStrategy;
  return el.getAttribute(MOUNT_ATTRIBUTE) ?? declared ?? 'eager';
}

/**
 * The instance is created on first mount, not on discovery: a component
 * waiting for its strategy has no instance yet, so it stays invisible to
 * `$query`, `$closest` and `$watchChildren`, and announces nothing.
 */
function isCurrentPair(el: HTMLElement, name: string, controller: PairController): boolean {
  return (
    controller.state === 'live' &&
    controllers.get(el)?.get(name) === controller &&
    el.isConnected &&
    declaresComponent(el, name) &&
    resolveStrategy(el, controller.source) === controller.strategy
  );
}

function mountPair(
  el: HTMLElement,
  name: string,
  ComponentClass: BaseConstructor,
  controller: PairController,
): void {
  if (!isCurrentPair(el, name, controller)) {
    return;
  }
  let instance = el[INSTANCES]?.get(name);
  try {
    if (!instance) {
      instance = new ComponentClass(el);
    }
    instance.$mount();
  } catch (error) {
    // A failed derived constructor can leave the instance published by `Base`.
    if (!instance) {
      el[INSTANCES]?.delete(name);
    }
    reportDiagnostic('component.mount-failed', `Failed to mount component "${name}".`, error, {
      component: name,
      target: el,
    });
  }
}

function unmountPair(el: HTMLElement, name: string, controller: PairController): void {
  if (isCurrentPair(el, name, controller)) {
    el[INSTANCES]?.get(name)?.$unmount();
  }
}

/**
 * Import the class a lazy declaration names, once.
 *
 * Importing is one-shot even on a reversible strategy, so the controller
 * stands down here instead of tearing its own trigger down: `media:` fires
 * while `applyMountStrategy()` is still running, when no teardown exists yet.
 * A spent controller fails `isCurrentPair()`, which is what makes a second
 * trigger inert, and the controller replacing it disposes the strategy.
 */
function importPair(el: HTMLElement, name: string, controller: PairController): void {
  if (!isCurrentPair(el, name, controller)) {
    return;
  }
  controller.state = 'spent';
  if (controller.eager) {
    // Before the import starts, so its registration task finds them.
    for (const tracker of controller.trackers) {
      addImportTracker(name, tracker);
    }
  }
  const work = importComponent(name, el);
  if (controller.eager) {
    // DOM settlement tracks eager imports only; conditional triggers can remain pending.
    trackWork(work, controller.trackers);
  }
}

/** The hooks a strategy drives: mount a class, or import the module naming one. */
function hooksFor(el: HTMLElement, name: string, controller: PairController): MountStrategyHooks {
  const { source } = controller;
  if (isBaseConstructor(source)) {
    return {
      mount: () => mountPair(el, name, source, controller),
      unmount: () => unmountPair(el, name, controller),
    };
  }
  return { mount: () => importPair(el, name, controller), unmount() {} };
}

/**
 * Let the calls in context wait for a pair scheduled before they reached it:
 * the mutation processor reconciles an element inserted just before a call,
 * so the call's own scan finds its eager pair already scheduled.
 */
function joinPair(controller: PairController, name: string): void {
  if (!controller.eager || controller.state === 'disposed') {
    return;
  }
  for (const tracker of trackersOwning(name)) {
    if (controller.trackers.has(tracker)) {
      continue;
    }
    if (controller.trackers === NO_TRACKERS) {
      controller.trackers = new Set();
    }
    (controller.trackers as Set<RegistrationTracker>).add(tracker);
    const pendingImport = controller.state === 'spent' ? imports.get(name) : undefined;
    if (pendingImport) {
      // The trigger fired: wait for the import and the registration it ends with.
      addImportTracker(name, tracker);
      tracker.add(pendingImport);
    } else if (controller.work) {
      tracker.add(controller.work);
    }
  }
}

function disposeController(el: Element, name: string): void {
  const pairs = controllers.get(el);
  const controller = pairs?.get(name);
  if (!controller) {
    return;
  }
  controller.state = 'disposed';
  controller.dispose();
  pairs?.delete(name);
  if (pairs?.size === 0) {
    controllers.delete(el);
  }
}

/**
 * Schedule one element/component pair on the strategy that element resolves
 * to, whichever half of the registry answers for the name.
 *
 * A controller is replaced when the strategy changes and when the source
 * does — which is how an import lands: `registerComponent()` swaps the entry
 * for the class, and this pass turns the spent import trigger into a mount
 * controller for the same pair.
 */
function schedule(el: HTMLElement, name: string): void {
  const source = registry.get(name) ?? manifest.get(name);
  if (!source) {
    return;
  }

  const strategy = resolveStrategy(el, source);
  let pairs = controllers.get(el);
  const previous = pairs?.get(name);
  if (previous?.strategy === strategy && previous.source === source) {
    joinPair(previous, name);
    return;
  }
  // Read before teardown, which marks the controller disposed: a spent
  // trigger on this very strategy is a condition already satisfied.
  const wasSatisfied = previous?.state === 'spent' && previous.strategy === strategy;
  if (previous) {
    disposeController(el, name);
  }

  pairs = controllers.get(el);
  if (!pairs) {
    pairs = new Map();
    controllers.set(el, pairs);
  }

  const { eager, reversible } = mountStrategyBehaviour(strategy);
  const controller: PairController = {
    dispose() {},
    eager,
    trackers: eager ? trackersOwning(name) : NO_TRACKERS,
    source,
    state: 'live',
    strategy,
  };
  pairs.set(name, controller);
  const applied = applyMountStrategy(el, strategy, hooksFor(el, name, controller));
  controller.dispose = applied.dispose;
  if (!applied.valid) {
    reportDiagnostic(
      'component.invalid-mount-strategy',
      `Failed to apply mount strategy "${strategy}" to component "${name}".`,
      applied.error,
      { component: name, target: el },
    );
  }
  controller.work = applied.eagerWork;
  trackWork(applied.eagerWork, controller.trackers);

  // The class this pair just received is here because its own trigger fired.
  // A one-shot condition cannot fire twice, so waiting for it again would
  // leave the component unmounted forever; the import is the proof it was
  // satisfied. A reversible condition is simply observed again.
  //
  // An eager trigger has no condition to prove, and the strategy just applied
  // has already posted the mount to the background lane, tracked for DOM
  // settlement and cancelled by this controller's disposal. That is where it
  // stays: mounting here would run in the import's continuation, and modules
  // which resolve together — preloaded chunks do — would mount every one of
  // their components in one task.
  if (wasSatisfied && !reversible && !eager && isBaseConstructor(source)) {
    controller.dispose();
    mountPair(el, name, source, controller);
  }
}

/**
 * Make the framework state on one connected element match its final
 * `data-component` token set.
 */
function reconcileElement(el: HTMLElement): void {
  checkResponsiveAttributes(el, [COMPONENT_ATTRIBUTE]);
  syncResponsiveElement(el);
  const tokens = componentTokens(el);
  const names = new Set<string>([
    ...(controllers.get(el)?.keys() ?? []),
    ...(el[INSTANCES]?.keys() ?? []),
  ]);

  for (const name of names) {
    if (!tokens.has(name) && (registry.has(name) || manifest.has(name))) {
      disposeController(el, name);
      // Removing a declaration while the element remains is not a
      // disconnection: it withdraws the component identity from the element.
      // The two steps below say that in order — leave the mount cycle, then
      // drop the identity — where a disconnection only does the first and
      // keeps the instance for a later insertion. Declaring the name again
      // builds a new instance, which is what the responsive crossing back
      // expects.
      const instance = el[INSTANCES]?.get(name);
      if (instance) {
        instance.$unmount();
        el[INSTANCES]?.delete(name);
      }
    }
  }

  for (const name of tokens) {
    schedule(el, name);
  }
}

/**
 * Scan an inserted subtree once. Elements carrying retained instances are
 * included even when their declaration changed while detached.
 */
function scan(root: Node): void {
  if (!(root instanceof Element)) {
    return;
  }
  for (const el of [root, ...root.querySelectorAll<HTMLElement>('*')]) {
    if (hasComponentAttribute(el) || el[INSTANCES] || controllers.has(el)) {
      reconcileElement(el as HTMLElement);
    }
  }
}

/**
 * What one registration call waits for, and the promise it returns.
 *
 * Every piece of background work a call starts is added to its tracker when it
 * is created: the document scan, each element's reconciliation, each eager
 * mount, each eager import and the registration task of the module it lands.
 * The promise resolves when the count drops to zero. Work is attached through
 * the trackers in context — `activeTrackers` while a call registers, a scan
 * or reconciliation runs, or a lazy module registers — so nothing needs a
 * second scheduler: these are the same task handles `whenDOMSettled()`
 * waits for.
 *
 * A call only waits for the pairs of its own names (`names`, which grows
 * with the family and the lazy modules it registers). An element reconciled
 * for two calls at once schedules each pair on behalf of the call that owns
 * its name, so one call's import cannot hold another call's promise. A
 * conditional strategy is set up and never added: its pair has no trackers.
 * Work never rejects a tracker — a failure is counted as done.
 */
interface RegistrationTracker {
  names: Set<string>;
  promise: Promise<void>;
  add(work: Promise<unknown>): void;
  /** Drop the hold the call itself keeps while it registers. */
  release(): void;
  /** Resolve now, for `resetRegistry()`. */
  settle(): void;
}

const NO_TRACKERS: ReadonlySet<RegistrationTracker> = new Set();

/** The trackers not resolved yet, so `resetRegistry()` can resolve them. */
const liveTrackers = new Set<RegistrationTracker>();

/** The calls the work being created right now belongs to. */
let activeTrackers: ReadonlySet<RegistrationTracker> = NO_TRACKERS;

/** The calls waiting for a lazy module, read by its registration task. */
const importTrackers = new Map<string, Set<RegistrationTracker>>();

/** The tracker of the open batch, returned to a nested call. */
let batchTracker: RegistrationTracker | null = null;

function createTracker(): RegistrationTracker {
  // The call itself holds one count until it returns, so work it adds and
  // finishes synchronously cannot resolve it early.
  let pending = 1;
  let resolve = () => {};
  const promise = new Promise<void>((done) => {
    resolve = done;
  });
  const finish = () => {
    pending -= 1;
    if (pending === 0) {
      tracker.settle();
    }
  };
  const tracker: RegistrationTracker = {
    names: new Set(),
    promise,
    add(work) {
      if (!liveTrackers.has(tracker)) {
        return;
      }
      pending += 1;
      void work.then(finish, finish);
    },
    release: finish,
    settle() {
      if (liveTrackers.delete(tracker)) {
        resolve();
      }
    },
  };
  liveTrackers.add(tracker);
  return tracker;
}

/** A call waiting for a lazy module, read when the module registers. */
function addImportTracker(name: string, tracker: RegistrationTracker): void {
  let waiting = importTrackers.get(name);
  if (!waiting) {
    waiting = new Set();
    importTrackers.set(name, waiting);
  }
  waiting.add(tracker);
}

function settleAllTrackers(): void {
  // Deleting the entry being visited does not disturb `Set` iteration.
  for (const tracker of liveTrackers) {
    tracker.settle();
  }
}

/** Run with the given calls in context, so the work created is theirs too. */
function withTrackers<T>(trackers: ReadonlySet<RegistrationTracker>, run: () => T): T {
  const previous = activeTrackers;
  activeTrackers = trackers;
  try {
    return run();
  } finally {
    activeTrackers = previous;
  }
}

/** Track background work for DOM settlement and for the calls given. */
function trackWork(
  work: Promise<unknown> | undefined,
  trackers: ReadonlySet<RegistrationTracker>,
): void {
  if (!work) {
    return;
  }
  trackDOMLifecycleWork(work);
  for (const tracker of trackers) {
    tracker.add(work);
  }
}

/** Add the calls in context to queued work they join. */
function joinTrackers(trackers: Set<RegistrationTracker>, work: Promise<unknown>): void {
  for (const tracker of activeTrackers) {
    if (!trackers.has(tracker)) {
      trackers.add(tracker);
      tracker.add(work);
    }
  }
}

/** The calls in context which registered a name: they wait for its pairs. */
function trackersOwning(name: string): ReadonlySet<RegistrationTracker> {
  let owners: Set<RegistrationTracker> | null = null;
  for (const tracker of activeTrackers) {
    if (tracker.names.has(name)) {
      owners ??= new Set();
      owners.add(tracker);
    }
  }
  return owners ?? NO_TRACKERS;
}

/**
 * The names a registration call has added and not queued for a scan yet, or
 * `null` outside a call. Module-local rather than shared runtime state: a
 * batch opens and closes within one synchronous call.
 */
let pendingNames: Set<string> | null = null;

/**
 * Run one registration call — its classes, their families and its lazy
 * entries — and then queue one scan of the document for every name it added.
 *
 * Registration itself is synchronous: the names are in the registry when the
 * call returns. Finding and reconciling the elements which declare them is
 * not. A manifest built from a glob holds every component of a site, and a
 * page can declare many of them: reconciling them all in the caller's task —
 * often the evaluation of the app module — was one long task. The scan runs
 * in the background lane, and each element it finds is reconciled in a task
 * of its own, so the scheduler's 5 ms slices cut the work wherever it is
 * long. `whenDOMSettled()` waits for all of it, and the promise returned
 * here for the part this call started. A nested call, such as
 * `registerComponent()` inside a family, joins the batch that is already
 * open and returns its promise.
 */
function batchScans(register: () => void): Promise<void> {
  if (pendingNames) {
    register();
    return batchTracker?.promise ?? Promise.resolve();
  }
  const tracker = createTracker();
  const names = new Set<string>();
  pendingNames = names;
  batchTracker = tracker;
  try {
    withTrackers(new Set([...activeTrackers, tracker]), () => {
      try {
        register();
      } finally {
        pendingNames = null;
        batchTracker = null;
        // Names added before a failure are still scanned, as they were one by one.
        queueScan(names);
      }
    });
  } finally {
    tracker.release();
  }
  return tracker.promise;
}

/** Queue a newly registered name for the scan of the open batch. */
function scanName(name: string): void {
  for (const tracker of activeTrackers) {
    tracker.names.add(name);
  }
  if (pendingNames) {
    pendingNames.add(name);
  } else {
    queueScan(new Set([name]));
  }
}

/**
 * The queued document scan: the names waiting for it, the calls waiting for
 * it and its task. Calls made before it runs — one `registerComponent()` per
 * class at the top of an app module — join it, so they cost one query between
 * them. Module-local: two copies of the package scan for their own calls, and
 * reconciling an element twice changes nothing the second time.
 */
interface QueuedWork {
  task: ScheduledTask<void>;
  trackers: Set<RegistrationTracker>;
}
let queuedScan: (QueuedWork & { names: Set<string> }) | null = null;

/** The elements queued for reconciliation, each with its own background task. */
const queuedElements = new Map<HTMLElement, QueuedWork>();

/** Scan the document for newly registered names in the background lane. */
function queueScan(names: ReadonlySet<string>): void {
  if (names.size === 0) {
    return;
  }
  if (queuedScan) {
    for (const name of names) {
      queuedScan.names.add(name);
    }
    joinTrackers(queuedScan.trackers, queuedScan.task.promise);
    return;
  }
  const scanned = new Set(names);
  const trackers = new Set(activeTrackers);
  const task = defaultScheduler.background(() => {
    queuedScan = null;
    withTrackers(trackers, () => {
      for (const el of matchingElements(document.documentElement, scanned)) {
        queueReconciliation(el);
      }
    });
  });
  queuedScan = { names: scanned, task, trackers };
  // Each reconciliation joins the lifecycle work while this task still runs,
  // so `whenDOMSettled()` waits for every one of them.
  trackWork(task.promise, trackers);
}

/**
 * Reconcile one element in a background task of its own.
 *
 * The element is read when its turn comes, not when it was found: one removed
 * in between is skipped, and one whose declaration changed is reconciled from
 * its final tokens. Reconciliation is idempotent — a pair whose controller
 * already matches is left alone — so an element the mutation processor
 * reconciles too, because it was inserted or changed meanwhile, is neither
 * scheduled nor mounted twice.
 */
function queueReconciliation(el: HTMLElement): void {
  const queued = queuedElements.get(el);
  if (queued) {
    joinTrackers(queued.trackers, queued.task.promise);
    return;
  }
  const trackers = new Set(activeTrackers);
  const task = defaultScheduler.background(() => {
    queuedElements.delete(el);
    if (el.isConnected) {
      withTrackers(trackers, () => reconcileElement(el));
    }
  });
  queuedElements.set(el, { task, trackers });
  trackWork(task.promise, trackers);
}

/** Drop every queued scan and reconciliation, for `resetRegistry()`. */
function cancelQueuedScans(): void {
  queuedScan?.task.cancel();
  queuedScan = null;
  for (const { task } of queuedElements.values()) {
    task.cancel();
  }
  queuedElements.clear();
}

/**
 * The elements declaring any of the newly registered names — classes or lazy
 * entries — in document order. Only their own token matches matter, which
 * avoids a full document walk for every registration while inserted subtrees
 * still use the one-pass scanner above.
 *
 * One name is found with its own selector. Several names are found with one
 * query for every element declaring anything, filtered by its tokens here: a
 * selector list joining every name's selector costs the browser about as much
 * as one query per name, because it matches each element against each
 * selector of the list. Measured in Chromium for a hundred names over a
 * 3 000-node page: 37 ms for the joined selector, under 1 ms for this filter.
 * Either way an element is listed once, since reconciliation reads all of its
 * tokens. Every spelling counts, as in `selectorFor()`: a scoped declaration
 * is a discovery candidate at any breakpoint.
 */
function matchingElements(root: Element, names: ReadonlySet<string>): HTMLElement[] {
  if (names.size === 1) {
    const [name] = names;
    return withinRoot(root, selectorFor(name));
  }

  const attributes = [COMPONENT_ATTRIBUTE, ...responsiveAttributeNames(COMPONENT_ATTRIBUTE)];
  const selector = attributes.map((attribute) => `[${CSS.escape(attribute)}]`).join(',');
  return withinRoot(root, selector).filter((el) =>
    attributes.some((attribute) =>
      el
        .getAttribute(attribute)
        ?.split(/\s+/)
        .some((token) => names.has(token)),
    ),
  );
}

/** The root and its descendants matching a selector, in document order. */
function withinRoot(root: Element, selector: string): HTMLElement[] {
  const descendants = [...root.querySelectorAll<HTMLElement>(selector)];
  return root.matches(selector) ? [root as HTMLElement, ...descendants] : descendants;
}

// Disconnection unmounts an instance reversibly. Re-insertion remounts the same instance.
function unmountWithin(node: Node, snapshot?: readonly Element[]): void {
  if (!(node instanceof Element)) {
    return;
  }
  for (const el of snapshot ?? [node, ...node.querySelectorAll<HTMLElement>('*')]) {
    syncResponsiveElement(el as HTMLElement);
    const pairs = controllers.get(el);
    if (pairs) {
      for (const name of pairs.keys()) {
        disposeController(el, name);
      }
    }
    if (!el[INSTANCES]) {
      continue;
    }
    for (const instance of el[INSTANCES].values()) {
      instance.$unmount();
    }
  }
}

/** The attribute mutations of one batch, sorted by what they affect. */
interface AttributeChanges {
  declarations: Set<HTMLElement>;
  strategies: Set<HTMLElement>;
  options: Map<HTMLElement, Map<string, string | null>>;
}

function unmountRemovedSubtrees(records: readonly DOMMutationRecord[]): void {
  for (const { record, removedSubtrees } of records) {
    if (record.type === 'childList') {
      for (const node of record.removedNodes) {
        unmountWithin(node, removedSubtrees.get(node));
      }
    }
  }
}

function collectAttributeChanges(records: readonly DOMMutationRecord[]): AttributeChanges {
  const declarations = new Set<HTMLElement>();
  const strategies = new Set<HTMLElement>();
  const options = new Map<HTMLElement, Map<string, string | null>>();
  for (const { record } of records) {
    if (record.type !== 'attributes' || !(record.target instanceof HTMLElement)) {
      continue;
    }
    if (isComponentAttribute(record.attributeName)) {
      declarations.add(record.target);
    } else if (record.attributeName === MOUNT_ATTRIBUTE) {
      strategies.add(record.target);
    } else if (isOptionAttribute(record.attributeName)) {
      let changes = options.get(record.target);
      if (!changes) {
        changes = new Map();
        options.set(record.target, changes);
      }
      // Mutation records carry each preceding value; the batch is applied
      // against the final DOM, so only the first one is kept.
      rememberPreviousValue(changes, record.attributeName, record.oldValue);
    }
  }
  return { declarations, strategies, options };
}

function reconcileChangedElements({ declarations, strategies }: AttributeChanges): void {
  // Reconcile once from final DOM state even when a morph changed the same
  // attribute several times in this observer batch.
  for (const el of declarations) {
    if (el.isConnected) {
      reconcileElement(el);
    }
  }
  for (const el of strategies) {
    if (el.isConnected && !declarations.has(el)) {
      reconcileElement(el);
    }
  }
}

function applyOptionChanges({ options }: AttributeChanges): void {
  for (const [el, changes] of options) {
    if (!el.isConnected) {
      continue;
    }
    for (const instance of el[INSTANCES]?.values() ?? []) {
      if (instance.$isMounted) {
        // Pass the full batch so responsive options can resolve previous values.
        instance.$optionsChanged(changes);
      }
    }
  }
}

function scanAddedNodes(records: readonly DOMMutationRecord[]): void {
  for (const { record } of records) {
    if (record.type === 'childList') {
      for (const node of record.addedNodes) {
        if (node.isConnected) {
          scan(node);
        }
      }
    }
  }
}

function processMutations(records: readonly DOMMutationRecord[]): void {
  // One read of the active breakpoint for the whole batch, not one per element.
  withActiveBreakpoint(() => applyMutations(records));
}

function applyMutations(records: readonly DOMMutationRecord[]): void {
  // Teardown must finish before a moved node mounts under its new ancestor.
  unmountRemovedSubtrees(records);
  // Every attribute of the batch is collected before any of them is applied,
  // so an element touched several times reconciles once, from final DOM state.
  const changes = collectAttributeChanges(records);
  reconcileChangedElements(changes);
  // Option effects only run on components which survived declaration
  // reconciliation and are mounted in this cycle. A waiting strategy reads
  // the final values when it eventually mounts.
  applyOptionChanges(changes);
  // Insertions come last: a node moved within this batch was torn down above
  // and mounts here, under the ancestor it ended up in.
  scanAddedNodes(records);
}
