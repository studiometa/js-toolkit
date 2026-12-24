import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { onEscape } from './escape.js';

const releases: Array<() => void> = [];

/** Register a surface that is released after the test, whatever happens. */
function open(...args: Parameters<typeof onEscape>): () => void {
  const release = onEscape(...args);
  releases.push(release);
  return release;
}

afterEach(() => {
  for (const release of releases.splice(0)) {
    release();
  }
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

function press(init: KeyboardEventInit = {}, target: EventTarget = document.body): KeyboardEvent {
  const event = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
}

describe('onEscape', () => {
  it('closes the last opened surface only, one per press', () => {
    const closed: string[] = [];
    const releaseFirst = open(() => {
      closed.push('first');
      releaseFirst();
    });
    const releaseSecond = open(() => {
      closed.push('second');
      releaseSecond();
    });

    press();
    expect(closed).toEqual(['second']);

    press();
    expect(closed).toEqual(['second', 'first']);

    press();
    expect(closed).toEqual(['second', 'first']);
  });

  it('skips the surfaces that are not active, and reads that on each press', () => {
    const first = vi.fn();
    const second = vi.fn();
    let isActive = false;
    open(first);
    open(second, () => isActive);

    press();
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();

    isActive = true;
    press();
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('takes the key with `preventDefault()` only when a surface is active', () => {
    let isActive = true;
    open(
      () => {},
      () => isActive,
    );

    expect(press().defaultPrevented).toBe(true);

    isActive = false;
    expect(press().defaultPrevented).toBe(false);
  });

  it('ignores the other keys', () => {
    const close = vi.fn();
    open(close);

    expect(press({ key: 'Enter' }).defaultPrevented).toBe(false);
    expect(close).not.toHaveBeenCalled();
  });

  it('leaves the key to a field that has already handled it', () => {
    const close = vi.fn();
    const field = document.createElement('input');
    document.body.append(field);
    field.addEventListener('keydown', (event) => event.preventDefault());
    open(close);

    press({}, field);
    expect(close).not.toHaveBeenCalled();
  });

  it('ignores the key that ends an IME composition', () => {
    const close = vi.fn();
    open(close);

    expect(press({ isComposing: true }).defaultPrevented).toBe(false);
    expect(close).not.toHaveBeenCalled();
  });

  it('closes one surface for a held key, and cancels its repeats', () => {
    const first = vi.fn();
    const second = vi.fn();
    open(first);
    const release = open(() => {
      second();
      release();
    });

    press();
    expect(press({ repeat: true }).defaultPrevented).toBe(true);
    expect(press({ repeat: true }).defaultPrevented).toBe(true);

    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });

  it('listens to the document only while a surface is open', () => {
    const add = vi.spyOn(document, 'addEventListener');
    const remove = vi.spyOn(document, 'removeEventListener');

    const releaseFirst = open(() => {});
    const releaseSecond = open(() => {});
    expect(add).toHaveBeenCalledTimes(1);

    releaseFirst();
    expect(remove).not.toHaveBeenCalled();

    releaseSecond();
    expect(remove).toHaveBeenCalledTimes(1);
    expect(remove.mock.calls[0]).toEqual(add.mock.calls[0]);
    expect(press().defaultPrevented).toBe(false);
  });

  it('releases once, however many times it is called', () => {
    const first = vi.fn();
    open(first);
    const release = open(() => {});

    release();
    release();
    release();

    press();
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('gives a surface opened by `close()` its own press', () => {
    const confirmation = vi.fn();
    const release = open(() => {
      release();
      open(confirmation);
    });

    press();
    expect(confirmation).not.toHaveBeenCalled();

    press();
    expect(confirmation).toHaveBeenCalledTimes(1);
  });

  it('can release other surfaces during `close()`', () => {
    const child = vi.fn();
    const sibling = vi.fn();
    open(sibling);
    const releaseChild = open(child, () => false);
    const releaseParent = open(() => {
      releaseChild();
      releaseParent();
    });

    press();
    expect(sibling).not.toHaveBeenCalled();

    press();
    expect(sibling).toHaveBeenCalledTimes(1);
    expect(child).not.toHaveBeenCalled();
  });

  it('keeps the press and the order when `close()` throws', () => {
    const error = new Error('close failed');
    const reported = vi.fn((event: ErrorEvent) => event.preventDefault());
    const first = vi.fn();
    open(first);
    const release = open(() => {
      throw error;
    });

    // The browser reports what a listener throws: nothing is swallowed.
    window.addEventListener('error', reported);
    const event = press();
    window.removeEventListener('error', reported);

    expect(reported.mock.calls[0][0].error).toBe(error);
    expect(event.defaultPrevented).toBe(true);
    expect(first).not.toHaveBeenCalled();

    release();
    press();
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('keeps a modal dialog behind the surface open', async () => {
    const dialog = document.createElement('dialog');
    document.body.append(dialog);
    dialog.showModal();
    const release = open(() => release());

    await userEvent.keyboard('{Escape}');
    expect(dialog.open).toBe(true);

    await userEvent.keyboard('{Escape}');
    expect(dialog.open).toBe(false);
  });

  it('keeps an auto popover behind the surface open', async () => {
    const popover = document.createElement('div');
    popover.popover = 'auto';
    document.body.append(popover);
    popover.showPopover();
    const release = open(() => release());

    await userEvent.keyboard('{Escape}');
    expect(popover.matches(':popover-open')).toBe(true);

    await userEvent.keyboard('{Escape}');
    expect(popover.matches(':popover-open')).toBe(false);
  });
});
