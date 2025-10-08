import { TestBed } from '@angular/core/testing';

import { EmployeeExService } from './employee-ex.service';

describe('EmployeeExService', () => {
  let service: EmployeeExService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeExService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
