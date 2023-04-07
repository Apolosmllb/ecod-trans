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
import {SignInComponent} from "./app/security/pages/sign-in/sign-in.component";
import {UserGuard} from "./app/shared/guard/user.guard";
import {UserAdminComponent} from "./app/usuarios/pages/user-admin/user-admin.component";
import {
  AgregarUsuarioFormComponent
} from "./app/usuarios/pages/form/agregar-usuario-form/agregar-usuario-form.component";
import {EditarUsuarioFormComponent} from "./app/usuarios/pages/form/editar-usuario-form/editar-usuario-form.component";

const routes: Routes = [
  //viajes
  { path: 'viajes', component: ViajesComponent,
    canActivate:[UserGuard]},
  { path: 'agregar-viaje', component: AgregarViajeFormComponent,
    canActivate:[UserGuard]},
  { path: 'editar-viaje', component: EditarViajeFormComponent,
    canActivate:[UserGuard]},

  //liquidaciones
  { path: 'liquidaciones', component: LiquidacionesComponent,
    canActivate:[UserGuard]
  },
  { path: 'editar-liquidaciones', component: EditarLiquidacionesFormComponent,
    canActivate:[UserGuard]},
  { path: 'reporte-boleta', component:ReporteBoletaComponent,
    canActivate:[UserGuard]
  },

  //empresa-placas
  { path: 'empresas-placas', component: EmpresasPlacasComponent,
    canActivate:[UserGuard]
  },
  { path: 'agregar-empresas-placas', component: AgregarEmpresasPlacasFormComponent,
    canActivate:[UserGuard]
  },
  { path: 'editar-empresas-placas', component: EditarEmpresasPlacasFormComponent,
    canActivate:[UserGuard]
  },
  //Admin-placas
  { path: 'admin-users', component: UserAdminComponent,
    canActivate:[UserGuard]
  },
  { path: 'agregar-usuario', component: AgregarUsuarioFormComponent,

    canActivate:[UserGuard]
  },
  { path: 'editar-usuario', component: EditarUsuarioFormComponent,
    canActivate:[UserGuard]
  },


  { path: '', redirectTo: 'viajes', pathMatch: "full"},

  { path: 'sign-in', component: SignInComponent, canActivate: [UserGuard], data: { requiresAuth: false } },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
