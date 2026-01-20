import type { PlotElementDirective } from '../../plot-element/plot-element.directive';

export class ShadowPlotTreeService {
  // ключ-uid (от лодаша) + значение все актуальные элементы
  protected elementMap: Record<string, PlotElementDirective>;

  /* public buildFrom(tree: StructureTree): ComponentRef<PlotGroupDirective> {
       return null;
     }
     
     public buildElement(element: StructureNode): ComponentRef<PlotElementDirective> {
       return null;
     } */

  /* public registerCmp(cmp: PlotElementDirective): void {
       this.elementMap[_.uniqueId('shadow-plot')] = cmp;
     } */
}
