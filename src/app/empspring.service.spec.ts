import { TestBed } from '@angular/core/testing';

import { EmpspringService } from './empspring.service';

describe('EmpspringService', () => {
  let service: EmpspringService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmpspringService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
