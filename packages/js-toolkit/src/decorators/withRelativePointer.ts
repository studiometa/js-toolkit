import type { Base, BaseConfig, BaseProps } from '../Base/Base.js';
import type { BaseDecorator, BaseInterface } from '../Base/types.js';
import { type PointerServiceProps, usePointer } from '../services/PointerService.js';

export type RelativePointerDecoratorOptions = {
  target?: (this: Base, instance: Base) => HTMLElement;
};

export interface RelativePointerInterface extends BaseInterface {
  movedrelative?(props: PointerServiceProps): void;
}

/**
 * Add dragging capabilities to a component.
 * @link https://js-toolkit-v3.studiometa.dev/api/decorators/withRelativePointer.html
 */
export function withRelativePointer<S extends Base>(
  BaseClass: typeof Base,
  { target = (instance) => instance.$el }: RelativePointerDecoratorOptions = {},
): BaseDecorator<RelativePointerInterface, S> {
  /**
   * Class.
   */
  class WithRelativePointer<T extends BaseProps = BaseProps> extends BaseClass<T> {
    /**
     * Config.
     */
    static config: BaseConfig = {
      ...BaseClass.config,
      emits: ['movedrelative'],
    };

    /**
     * Class constructor.
     */
    constructor(element: HTMLElement) {
      super(element);

      this.$on('mounted', () => {
        this.$services.register(
          'movedrelative',
          usePointer.bind(undefined, target.call(this, this)),
        );
        this.$services.enable('movedrelative');
      });

      this.$on('destroyed', () => {
        this.$services.disable('movedrelative');
        this.$services.unregister('movedrelative');
      });
    }
  }

  // @ts-ignore
  return WithRelativePointer;
}
