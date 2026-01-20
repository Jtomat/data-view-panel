import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorderStyleControlComponent } from './border-style-control.component';

describe('BorderStyleControlComponent', () => {
  let component: BorderStyleControlComponent;
  let fixture: ComponentFixture<BorderStyleControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorderStyleControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BorderStyleControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
