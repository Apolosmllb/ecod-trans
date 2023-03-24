import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarViajeFormComponent } from './agregar-viaje-form.component';

describe('AgregarViajeFormComponent', () => {
  let component: AgregarViajeFormComponent;
  let fixture: ComponentFixture<AgregarViajeFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgregarViajeFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarViajeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
