import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotTreeViewComponent } from './plot-tree-view.component';

describe('PlotTreeViewComponent', () => {
  let component: PlotTreeViewComponent;
  let fixture: ComponentFixture<PlotTreeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlotTreeViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlotTreeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
