import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetGroupItemFormComponent } from './widget-group-item-form.component';

describe('WidgetGroupItemFormComponent', () => {
  let component: WidgetGroupItemFormComponent;
  let fixture: ComponentFixture<WidgetGroupItemFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetGroupItemFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetGroupItemFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
