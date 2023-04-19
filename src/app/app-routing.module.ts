import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import {ViajesComponent} from "./viajes/pages/viajes/viajes.component";
import {LiquidacionesComponent} from "./liquidaciones_/pages/liquidaciones/liquidaciones.component";
import {EmpresasPlacasComponent} from "./empresas-placas/pages/empresas-placas/empresas-placas.component";
import {AgregarViajeFormComponent} from "./viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {EditarViajeFormComponent} from "./viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {
  EditarLiquidacionesFormComponent
} from "./liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component";
import {
  AgregarEmpresasPlacasFormComponent
} from "./empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component";
import {
  EditarEmpresasPlacasFormComponent
} from "./empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component";
import {ReporteBoletaComponent} from "./liquidaciones_/pages/reporte-boleta/reporte-boleta.component";
import {SignInComponent} from "./security/pages/sign-in/sign-in.component";
import {UserGuard} from "./shared/guard/user.guard";
import {UserAdminComponent} from "./usuarios/pages/user-admin/user-admin.component";
import {
  AgregarUsuarioFormComponent
} from "./usuarios/pages/form/agregar-usuario-form/agregar-usuario-form.component";
import {EditarUsuarioFormComponent} from "./usuarios/pages/form/editar-usuario-form/editar-usuario-form.component";
import {ErrorComponent} from "./shared/utils/error/error.component";

const routes: Routes = [
  //viajes
  {
    path: 'viajes', component: ViajesComponent,
    canActivate: [UserGuard],
    data: {allowedRoles: ['admin', 'guiero']}
  },

  {
    path: 'agregar-viaje', component: AgregarViajeFormComponent,
    canActivate: [UserGuard],
    data: {allowedRoles: ['admin', 'guiero']}
  },
  {
    path: 'editar-viaje', component: EditarViajeFormComponent,
    canActivate: [UserGuard],
    data: {allowedRoles: ['admin', 'guiero']}
  },

  //liquidaciones
  {
    path: 'liquidaciones', component: LiquidacionesComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  {
    path: 'editar-liquidaciones', component: EditarLiquidacionesFormComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  {
    path: 'reporte-boleta', component: ReporteBoletaComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },

  //empresa-placas
  {
    path: 'empresas-placas', component: EmpresasPlacasComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin'],}
  },
  {
    path: 'agregar-empresas-placas', component: AgregarEmpresasPlacasFormComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  {
    path: 'editar-empresas-placas', component: EditarEmpresasPlacasFormComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  //Admin-placas
  {
    path: 'admin-users', component: UserAdminComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  {
    path: 'agregar-usuario', component: AgregarUsuarioFormComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },
  {
    path: 'editar-usuario', component: EditarUsuarioFormComponent,
    canActivate: [UserGuard], data: {allowedRoles: ['admin']}
  },


  //rutas shared
  {path: 'error', component: ErrorComponent},
  {path: '', redirectTo: 'viajes', pathMatch: "full"},
  {path: 'sign-in', component: SignInComponent, canActivate: [UserGuard], data: {requiresAuth: false}},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
