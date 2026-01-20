import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetRepositoryTableComponent } from './widget-repository-table.component';

describe('WidgetRepositoryTableComponent', () => {
  let component: WidgetRepositoryTableComponent;
  let fixture: ComponentFixture<WidgetRepositoryTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetRepositoryTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetRepositoryTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
