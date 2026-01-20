import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { WidgetGroupChildrenTable } from './widget-group-children-table.component';

describe('WidgetGroupTableComponent', () => {
  let component: WidgetGroupChildrenTable;
  let fixture: ComponentFixture<WidgetGroupChildrenTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetGroupChildrenTable],
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetGroupChildrenTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
