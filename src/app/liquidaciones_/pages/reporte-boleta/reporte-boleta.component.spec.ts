import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteBoletaComponent } from './reporte-boleta.component';

describe('ReporteBoletaComponent', () => {
  let component: ReporteBoletaComponent;
  let fixture: ComponentFixture<ReporteBoletaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteBoletaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteBoletaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
