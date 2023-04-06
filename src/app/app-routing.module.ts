import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import {ViajesComponent} from "./app/viajes/pages/viajes/viajes.component";
import {LiquidacionesComponent} from "./app/liquidaciones_/pages/liquidaciones/liquidaciones.component";
import {EmpresasPlacasComponent} from "./app/empresas-placas/pages/empresas-placas/empresas-placas.component";
import {AgregarViajeFormComponent} from "./app/viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {EditarViajeFormComponent} from "./app/viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {EditarLiquidacionesFormComponent} from "./app/liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component";
import {AgregarEmpresasPlacasFormComponent} from "./app/empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component";
import {EditarEmpresasPlacasFormComponent} from "./app/empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component";
import {ReporteBoletaComponent} from "./app/liquidaciones_/pages/reporte-boleta/reporte-boleta.component";

const routes: Routes = [
  //viajes
  { path: 'viajes', component: ViajesComponent },
  { path: 'agregar-viaje', component: AgregarViajeFormComponent },
  { path: 'editar-viaje', component: EditarViajeFormComponent },

  //liquidaciones
  { path: 'liquidaciones', component: LiquidacionesComponent },
  { path: 'editar-liquidaciones', component: EditarLiquidacionesFormComponent },
  { path: 'reporte-boleta', component:ReporteBoletaComponent},

  //empresa-placas
  { path: 'empresas-placas', component: EmpresasPlacasComponent },
  { path: 'agregar-empresas-placas', component: AgregarEmpresasPlacasFormComponent },
  { path: 'editar-empresas-placas', component: EditarEmpresasPlacasFormComponent },

  { path: '', redirectTo: 'viajes', pathMatch: "full"},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
