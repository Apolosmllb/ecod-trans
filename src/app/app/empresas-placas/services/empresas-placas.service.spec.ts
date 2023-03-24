import { TestBed } from '@angular/core/testing';

import { EmpresasPlacasService } from './empresas-placas.service';

describe('EmpresasPlacasService', () => {
  let service: EmpresasPlacasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmpresasPlacasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
