import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurePipesComponent } from './pure-pipes.component';

describe('PurePipesComponent', () => {
  let component: PurePipesComponent;
  let fixture: ComponentFixture<PurePipesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PurePipesComponent]
    });
    fixture = TestBed.createComponent(PurePipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
