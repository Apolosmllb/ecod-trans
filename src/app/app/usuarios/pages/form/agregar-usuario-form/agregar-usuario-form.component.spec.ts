import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarUsuarioFormComponent } from './agregar-usuario-form.component';

describe('AgregarUsuarioFormComponent', () => {
  let component: AgregarUsuarioFormComponent;
  let fixture: ComponentFixture<AgregarUsuarioFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgregarUsuarioFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarUsuarioFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
