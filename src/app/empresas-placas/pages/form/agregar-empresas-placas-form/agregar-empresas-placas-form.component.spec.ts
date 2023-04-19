import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarEmpresasPlacasFormComponent } from './agregar-empresas-placas-form.component';

describe('AgregarEmpresasPlacasFormComponent', () => {
  let component: AgregarEmpresasPlacasFormComponent;
  let fixture: ComponentFixture<AgregarEmpresasPlacasFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgregarEmpresasPlacasFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarEmpresasPlacasFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
