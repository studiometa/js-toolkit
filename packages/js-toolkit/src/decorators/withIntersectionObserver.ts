import type { Base, BaseConfig, BaseProps } from '../Base/Base.js';
import type { BaseDecorator, BaseInterface } from '../Base/types.js';
import { createRange } from '../utils/math/createRange.js';

export interface WithIntersectionObserverProps extends BaseProps {
  $options: {
    intersectionObserver: IntersectionObserverInit;
  };
  $observer: IntersectionObserver;
  intersected(entries: IntersectionObserverEntry[]): void;
}

export interface WithIntersectionObserverInterface extends BaseInterface {
  $observer: IntersectionObserver;
}

/**
 * IntersectionObserver decoration.
 * @link https://js-toolkit-v3.studiometa.dev/api/decorators/withIntersectionObserver.html
 */
export function withIntersectionObserver<S extends Base>(
  BaseClass: typeof Base,
  // eslint-disable-next-line unicorn/no-object-as-default-parameter
  defaultOptions: IntersectionObserverInit = { threshold: createRange(0, 1, 0.01) },
): BaseDecorator<WithIntersectionObserverInterface, S, WithIntersectionObserverProps> {
  /**
   * Class.
   */
  class WithIntersectionObserver<T extends BaseProps = BaseProps> extends BaseClass<
    T & WithIntersectionObserverProps
  > {
    /**
     * Config
     */
    static config: BaseConfig = {
      ...BaseClass.config,
      options: {
        intersectionObserver: Object,
      },
      emits: ['intersected'],
    };

    /**
     * Intersection observer instance.
     */
    $observer: IntersectionObserver;

    /**
     * Create an observer when the class in instantiated.
     */
    constructor(element: HTMLElement) {
      super(element);

      this.$observer = new IntersectionObserver(
        (entries) => {
          this.__callMethod('intersected', entries);
        },
        {
          ...defaultOptions,
          ...(this.$options.intersectionObserver as IntersectionObserverInit),
        },
      );

      this.$on('mounted', () => {
        this.$observer.observe(this.$el);
      });

      this.$on('destroyed', () => {
        this.$observer.unobserve(this.$el);
      });
    }
  }

  // @ts-ignore
  return WithIntersectionObserver;
}
