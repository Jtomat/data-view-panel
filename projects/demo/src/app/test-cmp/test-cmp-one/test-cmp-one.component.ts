import { Component } from '@angular/core';
import {DataPlotDirective} from "@dvp";




@Component({
  selector: 'app-test-cmp-one',
  standalone: true,
  templateUrl: './test-cmp-one.component.html',
  styleUrl: './test-cmp-one.component.scss'
})
export class TestCmpOneComponent extends DataPlotDirective<string>{

  protected acceptChange(event: Event): void {
    this.state.set((event.target as HTMLInputElement).value)
  }

}
