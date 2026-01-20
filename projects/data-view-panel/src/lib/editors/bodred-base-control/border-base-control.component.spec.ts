import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { BorderBaseControlComponent } from './border-base-control.component';

describe('BodredBaseControlComponent', () => {
  let component: BorderBaseControlComponent;
  let fixture: ComponentFixture<BorderBaseControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorderBaseControlComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BorderBaseControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
