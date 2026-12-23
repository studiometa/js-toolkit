import merge from 'deepmerge';
import type { Base, BaseConfig, BaseProps } from '../Base/Base.js';
import type { Options as DeepmergeOptions } from 'deepmerge';
import type { BaseDecorator, BaseInterface } from '../Base/types.js';

/**
 * Extends the configuration of an existing class.
 * @link https://js-toolkit-v3.studiometa.dev/api/decorators/withExtraConfig.html
 */
export function withExtraConfig<S extends Base>(
  BaseClass: typeof Base,
  config: Partial<BaseConfig>,
  options: DeepmergeOptions = {},
): BaseDecorator<BaseInterface, S> {
  const newConfig = merge(BaseClass.config, config, options);

  if (newConfig.name === BaseClass.config.name) {
    newConfig.name = `${BaseClass.config.name}WithExtraConfig`;
  }

  /**
   * Class.
   */
  class WithExtraConfig<T extends BaseProps = BaseProps> extends BaseClass<T> {
    /**
     * Config.
     */
    static config: BaseConfig = newConfig;
  }

  // @ts-ignore
  return WithExtraConfig;
}
