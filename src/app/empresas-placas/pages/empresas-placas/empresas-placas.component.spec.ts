import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpresasPlacasComponent } from './empresas-placas.component';

describe('EmpresasPlacasComponent', () => {
  let component: EmpresasPlacasComponent;
  let fixture: ComponentFixture<EmpresasPlacasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmpresasPlacasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpresasPlacasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
