import {Component, ViewChild} from '@angular/core';
import {Viaje} from "../../../viajes/model/viaje";
import {MatTableDataSource} from "@angular/material/table";
import {NgForm} from "@angular/forms";
import {MatPaginator} from "@angular/material/paginator";
import {MatSort} from "@angular/material/sort";
import {ViajesService} from "../../../viajes/services/viajes.service";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Liquidacion} from "../../model/liquidacion";
import {LiquidacionesService} from "../../services/liquidaciones.service";

@Component({
  selector: 'app-liquidacion.ts',
  templateUrl: './liquidaciones.component.html',
  styleUrls: ['./liquidaciones.component.css']
})
export class LiquidacionesComponent {
  liquidacionData: Liquidacion;
  dataSource: MatTableDataSource<any>;
  errorMessage:string = '';
  loading:boolean = false;

  color_pendiente: string = 'red';
  color_pagado: string = 'lightGreen';


  displayedColumns: string[] = ['id', 'fecha', 'ruc', 'razon_social', 'no_viajes', 'total', 'estado_factura', 'acciones'];

  @ViewChild('liquidacionesForm', {static: false})
  studentForm!: NgForm;

  @ViewChild(MatPaginator, {static: true})
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(private service: LiquidacionesService, private router: Router,
              private _snackBar: MatSnackBar,) {
    this.liquidacionData = {} as Liquidacion;
    this.dataSource = new MatTableDataSource<any>();

  }
  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    this.loading = true;
    this.service.getAll().subscribe((response: any) => {
      this.dataSource.data = response;
      this.loading = false;
    });
  }
  Editar(liquidacion:Liquidacion):void{
    localStorage.setItem("id",liquidacion.id.toString());
   this.router.navigate(["editar-liquidaciones"]);
  }
  Eliminar(ruc:string){
    this.loading = true;

    this.service.deleteEmpresaLiquidacion(ruc).subscribe(data => {
        this.successfulMessage('deleted');
        this.getAllLiquidaciones();
      },
      (error) => {
        this.errorMessage = error.message;
        this.failedMessage('error');
        this.loading = false;
      },
    )
  }

  getColor(estado_factura: string): string {
    if (estado_factura === 'PENDIENTE') {
      return 'lightpink';
    } else if (estado_factura === 'PAGADO') {
      return 'lightblue';
    }else {
      return 'white';
    }
  }

  successfulMessage(text: string) {
    this._snackBar.open(`Liquidación eliminado exitosamente`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }
  failedMessage(text: string) {
    this._snackBar.open(`${this.errorMessage}`, '', {
      duration: 2000,
      verticalPosition: 'top',
      politeness: 'polite'
    });
  }
}
