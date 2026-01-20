// @ts-ignore оно там есть
// eslint-disable-next-line @typescript-eslint/naming-convention
import PlainDraggable2 from 'plain-draggable';
import * as _ from 'lodash';

export type DraggableItem = (HTMLElement | SVGElement | DOMRect) & {
  gravity?: number | undefined;
};

export interface DraggableOptions {
  // @default Parent element
  containment: DraggableItem;
  // @default undefined
  snap: DraggableItem | Array<any> | Object | undefined;
  // @default undefined
  autoScroll: boolean | Window | HTMLElement | Object | undefined;
  // @default window
  target: HTMLElement | Window;
  // @default [40, 200, 1000]
  speed: number | Array<number>;
  // @default [100, 40, 0]
  sensitivity: number | Array<number>;

  minX: number | undefined;
  maxX: number | undefined;
  minY: number | undefined;
  maxY: number | undefined;

  // @default Draggable element
  handle: HTMLElement | SVGElement;
  // @default 9000
  zIndex: number;

  left: number | undefined;
  // @default false
  leftTop: boolean;
  top: number | undefined;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  onDrag: Function | undefined;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  onMove: Function | undefined;

  onDragStart?: (items: { left: number; top: number }) => void;

  onMoveStart?: (items: { left: number; top: number }) => void;

  onDragEnd?: (items: { left: number; top: number }) => void;
}

export interface DraggableProperties extends DraggableOptions {
  // @default false
  disabled: boolean;
  readonly element: HTMLElement | SVGElement;
  readonly rect: DOMRect;
}

export class PlainDraggable extends PlainDraggable2 {
  element: HTMLElement | SVGElement;
  rect: DOMRect;

  autoScroll: boolean | Window | HTMLElement | Object;
  containment: DraggableItem;
  disabled: boolean;

  handle: HTMLElement | SVGElement;
  left: number;
  maxX: number;
  maxY: number;
  minX: number;
  minY: number;

  sensitivity: number | Array<number>;
  snap: DraggableItem | Array<any> | Object;
  speed: number | Array<number>;
  target: HTMLElement | Window;
  top: number;
  zIndex: number;

  leftTop: boolean;
  gravity: number | undefined;

  static draggableCursor: string | Array<string>;
  static draggingCursor: string | Array<string>;
  static draggableClass: string;
  static draggingClass: string;
  static movingClass: string;
  protected __proto__: PlainDraggable2;

  constructor(target: DraggableItem, options: Partial<DraggableOptions> = {}) {
    // @ts-ignore получаем истинный объект
    // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression,@typescript-eslint/no-unsafe-call
    const __proto__ = super(target, options as DraggableOptions);

    this.__proto__ = __proto__;

    // @ts-ignore восстанавливаем скрытое свойство

    Object.keys(this.__proto__).forEach(k => {
      _.set(this, k, _.get(this.__proto__, k));
    });
  }
  // @ts-ignore ddd
  setOptions(options?: Partial<DraggableOptions>): void;
  // @ts-ignore ddd
  onDrag(...args: any[]): void;
  // @ts-ignore ddd
  onDragEnd(...args: any[]): void;
  // @ts-ignore ddd
  onDragStart(...args: any[]): void;
  // @ts-ignore ddd
  onMove(...args: any[]): void;
  // @ts-ignore ddd
  onMoveStart(...args: any[]): void;
}
