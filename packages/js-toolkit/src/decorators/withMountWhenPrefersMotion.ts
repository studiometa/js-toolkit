import type { Base } from '../Base/Base.js';
import { withMountOnMediaQuery } from './withMountOnMediaQuery.js';
import { BaseDecorator, BaseInterface } from '../Base/types.js';

/**
 * @link https://js-toolkit-v3.studiometa.dev/api/decorators/withMountWhenPrefersMotion.html
 */
export function withMountWhenPrefersMotion<S extends Base = Base>(
  BaseClass: typeof Base,
): BaseDecorator<BaseInterface, S> {
  return withMountOnMediaQuery(BaseClass, 'not (prefers-reduced-motion)');
}
