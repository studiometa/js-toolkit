import type { Base, BaseConfig, BaseProps } from '../Base/Base.js';
import type { BaseDecorator, BaseInterface } from '../Base/types.js';
import {
  type DragServiceOptions,
  type DragServiceProps,
  useDrag,
} from '../services/DragService.js';

export type DragDecoratorOptions = DragServiceOptions & {
  target?: (this: Base, instance: Base) => HTMLElement;
};

export interface WithDragInterface extends BaseInterface {
  dragged?(props: DragServiceProps): void;
}

/**
 * Add dragging capabilities to a component.
 * @link https://js-toolkit-v3.studiometa.dev/api/decorators/withDrag.html
 */
export function withDrag<S extends Base>(
  BaseClass: typeof Base,
  { target = (instance) => instance.$el, ...options }: DragDecoratorOptions = {},
): BaseDecorator<BaseInterface, S> {
  /**
   * Class.
   */
  class WithDrag<T extends BaseProps = BaseProps> extends BaseClass<T & WithDragInterface> {
    /**
     * Config.
     */
    static config: BaseConfig = {
      ...BaseClass.config,
      emits: ['dragged'],
    };

    /**
     * Class constructor.
     */
    constructor(element: HTMLElement) {
      super(element);

      this.$on('mounted', () => {
        this.$services.register(
          'dragged',
          useDrag.bind(undefined, target.call(this, this), options),
        );
        this.$services.enable('dragged');
      });

      this.$on('destroyed', () => {
        this.$services.disable('dragged');
        this.$services.unregister('dragged');
      });
    }
  }

  // @ts-ignore
  return WithDrag;
}
