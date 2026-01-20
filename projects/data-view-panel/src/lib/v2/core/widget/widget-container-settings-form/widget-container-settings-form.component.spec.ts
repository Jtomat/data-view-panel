import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetContainerSettingsFormComponent } from './widget-container-settings-form.component';

describe('WidgetContainerSettingsFormComponent', () => {
  let component: WidgetContainerSettingsFormComponent;
  let fixture: ComponentFixture<WidgetContainerSettingsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetContainerSettingsFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetContainerSettingsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
