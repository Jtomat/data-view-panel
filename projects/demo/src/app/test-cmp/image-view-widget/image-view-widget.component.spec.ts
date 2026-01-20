import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageViewWidgetComponent } from './image-view-widget.component';

describe('ImageViewWidgetComponent', () => {
  let component: ImageViewWidgetComponent;
  let fixture: ComponentFixture<ImageViewWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageViewWidgetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageViewWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
