import { getSharedRuntimeSlot } from '../shared-runtime.js';

/** One open surface: how to close it, and whether it can take the key now. */
interface EscapeSurface {
  close: () => void;
  isActive: () => boolean;
}

/**
 * The open surfaces, in opening order, and the listener that serves them.
 *
 * One order per document, shared across evaluated copies of the package: with
 * one order per copy, each copy would close a surface on the same press. The
 * listener is in the slot too, and not at module scope, because the copy that
 * attaches it is not always the copy that releases the last surface: both must
 * give the same function to `removeEventListener()`.
 */
const state = /* @__PURE__ */ getSharedRuntimeSlot('escape', 1, () => {
  const surfaces: EscapeSurface[] = [];

  function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) {
      return;
    }

    // The rest of a held key. The press has already closed its surface, so
    // neither the next one nor the browser may act on it.
    if (event.repeat) {
      event.preventDefault();
      return;
    }

    const surface = surfaces.findLast(({ isActive }) => isActive());
    if (!surface) {
      return;
    }

    // Before `close()`: the press is taken, even when `close()` throws.
    event.preventDefault();
    surface.close();
  }

  return { surfaces, onKeydown };
});

/**
 * Close a surface with Escape, in turn with every other open surface.
 *
 * A menu opened from inside a dialog means two surfaces that both close on
 * Escape, and one press must close only the one in front. Each surface calls
 * this when it opens; a press closes the last one that is active, and only
 * that one, whatever its component is.
 *
 * The key is taken with `preventDefault()`, which also stops the browser from
 * closing a modal `<dialog>` or a `popover="auto"` on the same press. A press
 * whose default is already prevented is ignored, so a field that handles
 * Escape itself keeps it. When no surface is active, the event is left alone.
 *
 * The release is idempotent, so a surface may call it on close and again on
 * unmount. `close()` does not release the surface: a surface that stays open
 * stays in the order.
 *
 * @param close Close the surface.
 * @param isActive Whether the surface can take the key, read on each press.
 * Defaults to always.
 * @returns Take the surface out of the order.
 *
 * @example
 * ```js
 * const release = onEscape(() => menu.close());
 * // …later, whichever comes first
 * release();
 * ```
 * @link https://js-toolkit.studiometa.dev/utils/escape.html#onescape
 */
export function onEscape(close: () => void, isActive: () => boolean = () => true): () => void {
  const { surfaces, onKeydown } = state;
  const surface: EscapeSurface = { close, isActive };

  // Bubble phase: a handler inside the page sees the key first and can keep it.
  if (surfaces.length === 0) {
    document.addEventListener('keydown', onKeydown);
  }
  surfaces.push(surface);

  return () => {
    const index = surfaces.indexOf(surface);
    if (index === -1) {
      return;
    }

    surfaces.splice(index, 1);
    if (surfaces.length === 0) {
      document.removeEventListener('keydown', onKeydown);
    }
  };
}
