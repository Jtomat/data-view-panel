import {Component, effect, ElementRef, Signal, viewChild} from '@angular/core';
import {MatFormField, MatInput} from "@angular/material/input";
import {MatLabel} from "@angular/material/form-field";
import {FormsModule} from "@angular/forms";
import {Widget, WidgetComponent} from "@dvp";

export const IMAGE_VIEW_WIDGET = 'image-view-widget';

@Widget({
  token: IMAGE_VIEW_WIDGET,
  name: 'Custom 1'
})
@Component({
  selector: 'app-image-view-widget',
  imports: [
    MatLabel,
    MatFormField,
    MatInput,
    FormsModule
  ],
  templateUrl: './image-view-widget.component.html',
  styleUrl: './image-view-widget.component.scss'
})
export class ImageViewWidgetComponent extends WidgetComponent {

  protected imgRef: Signal<ElementRef<HTMLImageElement>> = viewChild('img', {read: ElementRef})

  protected dataChanged2 = effect(()=> {
    this.imgRef().nativeElement.src = this.data()
  })
}
