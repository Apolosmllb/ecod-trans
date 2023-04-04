import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from "@angular/common/http";
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import {RouterOutlet} from "@angular/router";
import {MatTableModule} from "@angular/material/table";
import {MatPaginatorModule} from "@angular/material/paginator";
import {MatIconModule} from "@angular/material/icon";
import {MatProgressBarModule} from "@angular/material/progress-bar";
import {MatProgressSpinnerModule} from "@angular/material/progress-spinner";
import {MatCardModule} from "@angular/material/card";
import {MatGridListModule} from "@angular/material/grid-list";
import {MatInputModule} from "@angular/material/input";
import {MatButtonModule} from "@angular/material/button";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {MatSliderModule} from "@angular/material/slider";
import {MatSortModule} from "@angular/material/sort";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatTooltipModule} from "@angular/material/tooltip";
import {MatSnackBarModule} from "@angular/material/snack-bar";
import { ViajesComponent } from './app/viajes/pages/viajes/viajes.component';
import {AgregarViajeFormComponent} from "./app/viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import { EditarViajeFormComponent } from './app/viajes/pages/form/editar-viaje-form/editar-viaje-form.component';
import {MatDividerModule} from "@angular/material/divider";
import {MatToolbarModule} from "@angular/material/toolbar";
import { LiquidacionesComponent } from './app/liquidaciones_/pages/liquidaciones/liquidaciones.component';
import { EditarLiquidacionesFormComponent } from './app/liquidaciones_/pages/form/editar-liquidaciones-form/editar-liquidaciones-form.component';
import { EmpresasPlacasComponent } from './app/empresas-placas/pages/empresas-placas/empresas-placas.component';
import { AgregarEmpresasPlacasFormComponent } from './app/empresas-placas/pages/form/agregar-empresas-placas-form/agregar-empresas-placas-form.component';
import { EditarEmpresasPlacasFormComponent } from './app/empresas-placas/pages/form/editar-empresas-placas-form/editar-empresas-placas-form.component';
import {MatSelectModule} from "@angular/material/select";
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";

@NgModule({
  declarations: [
    AppComponent,
    ViajesComponent,
    AgregarViajeFormComponent,
    EditarViajeFormComponent,
    LiquidacionesComponent,
    EditarLiquidacionesFormComponent,
    EmpresasPlacasComponent,
    AgregarEmpresasPlacasFormComponent,
    EditarEmpresasPlacasFormComponent,
  ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        RouterOutlet,
        MatTableModule,
        MatPaginatorModule,
        MatIconModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
        MatCardModule,
        MatInputModule,
        MatButtonModule,
        ReactiveFormsModule,
        CommonModule,
        MatSliderModule,
        MatSortModule,
        MatFormFieldModule,
        MatTooltipModule,
        MatSnackBarModule,
        MatGridListModule,
        HttpClientModule,
        FormsModule,
        MatDividerModule,
        MatToolbarModule,
        MatSelectModule,
        MatDatepickerModule,
       MatNativeDateModule
    ],
  providers: [MatDatepickerModule],
  bootstrap: [AppComponent]
})
export class AppModule { }
