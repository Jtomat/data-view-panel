import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WindowWrapperComponent } from './window-wrapper.component';

describe('WindowWrapperComponent', () => {
  let component: WindowWrapperComponent;
  let fixture: ComponentFixture<WindowWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WindowWrapperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WindowWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
