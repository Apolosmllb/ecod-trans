import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarEmpresasPlacasFormComponent } from './editar-empresas-placas-form.component';

describe('EditarEmpresasPlacasFormComponent', () => {
  let component: EditarEmpresasPlacasFormComponent;
  let fixture: ComponentFixture<EditarEmpresasPlacasFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditarEmpresasPlacasFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarEmpresasPlacasFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
