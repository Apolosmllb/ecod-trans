import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import {ViajesComponent} from "./app/viajes/pages/viajes/viajes.component";
import {AgregarViajeFormComponent} from "./app/viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {EditarViajeFormComponent} from "./app/viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {LiquidacionesComponent} from "./app/liquidaciones_/pages/liquidaciones/liquidaciones.component";
import {
  EditarLiquidacionesFormComponent
} from "./app/liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component";
import {EmpresasPlacasComponent} from "./app/empresas-placas/pages/empresas-placas/empresas-placas.component";
import {
  AgregarEmpresasPlacasFormComponent
} from "./app/empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component";
import {
  EditarEmpresasPlacasFormComponent
} from "./app/empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component";

const routes: Routes = [
  //viajes
  { path: 'viajes', component: ViajesComponent },
  { path: 'agregar-viaje', component: AgregarViajeFormComponent },
  { path: 'editar-viaje', component: EditarViajeFormComponent },

  //liquidaciones
  { path: 'liquidaciones', component: LiquidacionesComponent },
  { path: 'editar-liquidaciones', component: EditarLiquidacionesFormComponent },
  { path: '', redirectTo: 'viajes', pathMatch: "full"},

  //empresa-placas
  { path: 'empresas-placas', component: EmpresasPlacasComponent },
  { path: 'agregar-empresas-placas', component: AgregarEmpresasPlacasFormComponent },
  { path: 'editar-empresas-placas', component: EditarEmpresasPlacasFormComponent },


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
