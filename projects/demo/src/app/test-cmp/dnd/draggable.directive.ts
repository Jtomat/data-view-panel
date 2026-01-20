import {Directive, ElementRef, inject, Input} from "@angular/core";


@Directive()
export class Draggable {
    @Input() public draggable = false;

    public self: ElementRef<HTMLElement> = inject(ElementRef, { self: true });


}