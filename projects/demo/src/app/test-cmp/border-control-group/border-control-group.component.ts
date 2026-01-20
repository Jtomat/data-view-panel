import {Component, model} from '@angular/core';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-border-control-group',
  standalone: true,
  templateUrl: './border-control-group.component.html',
  imports: [
    FormsModule
  ],
  styleUrl: './border-control-group.component.scss'
})
export class BorderControlGroupComponent {

  public state = model('#AAFFDF')
}
