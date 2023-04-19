import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarLiquidacionesFormComponent } from './editar-liquidaciones-form.component';

describe('EditarLiquidacionesFormComponent', () => {
  let component: EditarLiquidacionesFormComponent;
  let fixture: ComponentFixture<EditarLiquidacionesFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditarLiquidacionesFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarLiquidacionesFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
