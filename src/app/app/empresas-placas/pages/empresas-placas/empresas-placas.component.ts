import {Component, ViewChild} from '@angular/core';
import {Liquidacion} from "../../../liquidaciones_/model/liquidacion";
import {MatTableDataSource} from "@angular/material/table";
import {NgForm} from "@angular/forms";
import {MatPaginator} from "@angular/material/paginator";
import {MatSort} from "@angular/material/sort";
import {LiquidacionesService} from "../../../liquidaciones_/services/liquidaciones.service";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {EmpresasPlacasService} from "../../services/empresas-placas.service";
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-empresas-placas',
  templateUrl: './empresas-placas.component.html',
  styleUrls: ['./empresas-placas.component.css']
})
export class EmpresasPlacasComponent {

  liquidacionData: Liquidacion;
  dataSource: MatTableDataSource<any>;
  errorMessage:string = '';
  loading:boolean = false;

  color_pendiente: string = 'red';
  color_pagado: string = 'lightGreen';


  displayedColumns: string[] = [ 'ruc', 'razon_social', 'tracto', 'tolva', 'acciones'];

  @ViewChild('liquidacionesForm', {static: false})
  studentForm!: NgForm;

  @ViewChild(MatPaginator, {static: true})
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(private service: EmpresasPlacasService, private router: Router,
              private _snackBar: MatSnackBar,) {
    this.liquidacionData = {} as Liquidacion;
    this.dataSource = new MatTableDataSource<any>();

  }
  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    console.log(this.dataSource.data.length);
    this.loading = true;
    this.service.getAll().subscribe((response: any) => {
      this.dataSource.data = response;
      this.loading = false;
    });
  }
  Editar(liquidacion:Liquidacion):void{
    localStorage.setItem("id",liquidacion.id.toString());
    this.router.navigate(["agregar-empresas-placas"]);
  }
  Eliminar(id:number){
    this.loading = true;

    this.service.delete(id).subscribe(data => {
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

  readExcel(event: any){
    let file = event.target.file[0];
    let fileReader = new FileReader();

    fileReader.readAsBinaryString(file);

    fileReader.onload = (e) =>{
      let workBook = XLSX.read(fileReader.result,{type:'binary'})
      let sheetNames = workBook.SheetNames;

    }

  }

}
