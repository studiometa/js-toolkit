/**
 * Wrap a value in the min and max range.
 * @link https://js-toolkit-v3.studiometa.dev/utils/math/wrap.html
 */
export function wrap(value: number, min: number, max: number): number {
  const range = max - min;

  if (!Number.isFinite(range)) {
    return value;
  }

  return min === max ? min : ((range + ((value - min) % range)) % range) + min;
}
