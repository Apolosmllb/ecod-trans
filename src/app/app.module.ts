import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { RouterOutlet } from "@angular/router";
import { FormsModule, ReactiveFormsModule} from "@angular/forms";
import { CommonModule} from "@angular/common";
import { ViajesComponent } from './viajes/pages/viajes/viajes.component';

/*ng-prime*/
import { TableModule } from 'primeng/table';
import {ButtonModule} from "primeng/button";
import {LiquidacionesComponent} from "./liquidaciones_/pages/liquidaciones/liquidaciones.component";
import {TagModule} from "primeng/tag";
import {EmpresasPlacasComponent} from "./empresas-placas/pages/empresas-placas/empresas-placas.component";
import {ToastModule} from "primeng/toast";
import {FileUploadModule} from "primeng/fileupload";
import {AgregarViajeFormComponent} from "./viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {CalendarModule} from "primeng/calendar";
import {ProgressSpinnerModule} from "primeng/progressspinner";
import {InputTextModule} from "primeng/inputtext";
import {EditarViajeFormComponent} from "./viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {EditarLiquidacionesFormComponent} from "./liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component";
import {DropdownModule} from "primeng/dropdown";
import {TreeSelectModule} from "primeng/treeselect";
import {AgregarEmpresasPlacasFormComponent} from "./empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component";
import {EditarEmpresasPlacasFormComponent} from "./empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component";
import { ReporteBoletaComponent } from './liquidaciones_/pages/reporte-boleta/reporte-boleta.component';
import {NavComponent} from "./shared/utils/nav/nav.component";
import {InputNumberModule} from "primeng/inputnumber";
import { SignInComponent } from './security/pages/sign-in/sign-in.component';
import {JWTInterceptorInterceptor} from "./shared/interceptor/jwtinterceptor.interceptor";
import {PanelModule} from "primeng/panel";
import {CheckboxModule} from "primeng/checkbox";
import { UserAdminComponent } from './usuarios/pages/user-admin/user-admin.component';
import {SidebarModule} from "primeng/sidebar";
import {MenubarModule} from "primeng/menubar";
import {ToolbarModule} from "primeng/toolbar";
import {RippleModule} from "primeng/ripple";
import { AgregarUsuarioFormComponent } from './usuarios/pages/form/agregar-usuario-form/agregar-usuario-form.component';
import { EditarUsuarioFormComponent } from './usuarios/pages/form/editar-usuario-form/editar-usuario-form.component';
import {TieredMenuModule} from "primeng/tieredmenu";
import { RolesDirective } from './shared/directives/roles.directive';
import { ErrorComponent } from "./shared/utils/error/error.component";
import {MenuModule} from "primeng/menu";
import {TriStateCheckboxModule} from "primeng/tristatecheckbox";
import {ConfirmationService, MessageService} from "primeng/api";
import {SelectButtonModule} from "primeng/selectbutton";
import {ConfirmDialogModule} from "primeng/confirmdialog";
import { NoContentComponent } from './shared/utils/components/no-content/no-content.component';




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
    UserAdminComponent,
    AgregarUsuarioFormComponent,
    EditarUsuarioFormComponent,
    RolesDirective,
    ErrorComponent,
    NoContentComponent,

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
        CheckboxModule,
        SidebarModule,
        MenubarModule,
        ToolbarModule,
        RippleModule,
        TieredMenuModule,
        MenuModule,
        TriStateCheckboxModule,
        SelectButtonModule,
        ConfirmDialogModule
    ],
  providers: [
    { provide: HTTP_INTERCEPTORS,
      useClass: JWTInterceptorInterceptor,
      multi: true,
    },
    MessageService,
    ConfirmationService,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
