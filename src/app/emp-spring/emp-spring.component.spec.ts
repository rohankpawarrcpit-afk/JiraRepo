import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpSpringComponent } from './emp-spring.component';

describe('EmpSpringComponent', () => {
  let component: EmpSpringComponent;
  let fixture: ComponentFixture<EmpSpringComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmpSpringComponent]
    });
    fixture = TestBed.createComponent(EmpSpringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
