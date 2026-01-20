import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorderComplexControlComponent } from './border-complex-control.component';

describe('BorderComplexControlComponent', () => {
  let component: BorderComplexControlComponent;
  let fixture: ComponentFixture<BorderComplexControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorderComplexControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BorderComplexControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
