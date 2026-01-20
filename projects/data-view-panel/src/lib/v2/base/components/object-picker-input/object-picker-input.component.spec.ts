import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectPickerInputComponent } from './object-picker-input.component';

describe('ObjectPickerInputComponent', () => {
  let component: ObjectPickerInputComponent;
  let fixture: ComponentFixture<ObjectPickerInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectPickerInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjectPickerInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
