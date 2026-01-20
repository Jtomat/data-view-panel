import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetSettingsFormComponent } from './widget-settings-form.component';

describe('WidgetSettingsFormComponent', () => {
  let component: WidgetSettingsFormComponent;
  let fixture: ComponentFixture<WidgetSettingsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetSettingsFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetSettingsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
