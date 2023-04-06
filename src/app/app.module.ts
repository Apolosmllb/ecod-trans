import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { RouterOutlet } from "@angular/router";
import { FormsModule, ReactiveFormsModule} from "@angular/forms";
import { CommonModule} from "@angular/common";
import { ViajesComponent } from './app/viajes/pages/viajes/viajes.component';

/*ng-prime*/
import { TableModule } from 'primeng/table';
import {ButtonModule} from "primeng/button";
import {LiquidacionesComponent} from "./app/liquidaciones_/pages/liquidaciones/liquidaciones.component";
import {TagModule} from "primeng/tag";
import {EmpresasPlacasComponent} from "./app/empresas-placas/pages/empresas-placas/empresas-placas.component";
import {ToastModule} from "primeng/toast";
import {FileUploadModule} from "primeng/fileupload";
import {AgregarViajeFormComponent} from "./app/viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {CalendarModule} from "primeng/calendar";
import {ProgressSpinnerModule} from "primeng/progressspinner";
import {InputTextModule} from "primeng/inputtext";
import {EditarViajeFormComponent} from "./app/viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {EditarLiquidacionesFormComponent} from "./app/liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component";
import {DropdownModule} from "primeng/dropdown";
import {TreeSelectModule} from "primeng/treeselect";
import {AgregarEmpresasPlacasFormComponent} from "./app/empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component";
import {EditarEmpresasPlacasFormComponent} from "./app/empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component";
import { ReporteBoletaComponent } from './app/liquidaciones_/pages/reporte-boleta/reporte-boleta.component';
import { NavComponent } from './app/utils/nav/nav.component';
import {InputNumberModule} from "primeng/inputnumber";
import { SignInComponent } from './app/security/pages/sign-in/sign-in.component';
import {JWTInterceptorInterceptor} from "./app/shared/interceptor/jwtinterceptor.interceptor";
import {PanelModule} from "primeng/panel";
import {CheckboxModule} from "primeng/checkbox";




@NgModule({
  declarations: [
    AppComponent,
    ViajesComponent,
    LiquidacionesComponent,
    EditarLiquidacionesFormComponent,
    EmpresasPlacasComponent,
    AgregarViajeFormComponent,
    EditarViajeFormComponent,
    AgregarEmpresasPlacasFormComponent,
    EditarEmpresasPlacasFormComponent,
    ReporteBoletaComponent,
    NavComponent,
    SignInComponent,

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterOutlet,
    ReactiveFormsModule,
    CommonModule,
    HttpClientModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule,
    FileUploadModule,
    CalendarModule,
    ProgressSpinnerModule,
    InputTextModule,
    DropdownModule,
    TreeSelectModule,
    InputNumberModule,
    PanelModule,
    CheckboxModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JWTInterceptorInterceptor, multi: true },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
