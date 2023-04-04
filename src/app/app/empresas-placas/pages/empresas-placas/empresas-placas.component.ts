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
  selectedFileName!: string | null;


  resul: any = {};

  liquidacionData: Liquidacion;
  dataSource: MatTableDataSource<any>;
  errorMessage:string = '';
  loading:boolean = false;

  color_pendiente: string = 'red';
  color_pagado: string = 'lightGreen';


  displayedColumns: string[] = [ 'index', 'ruc', 'razon_social', 'tracto', 'tolva', 'acciones'];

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
    this.router.navigate(["editar-empresas-placas"]);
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

  successfulMessage1(text: string) {
    this._snackBar.open(`Datos importados con exito`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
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
      horizontalPosition: 'right',
    });
  }

  onFileChange(event: any): void {
    const file: File = event.target.files[0];
    this.selectedFileName = file ? file.name : null;
    this.importExcel(file);
  }


  importExcel(file: File): void {
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const data: Uint8Array = new Uint8Array(e.target.result);
      const workbook: XLSX.WorkBook = XLSX.read(data, { type: 'array' });
      const worksheetName: string = workbook.SheetNames[0];
      const worksheet: XLSX.WorkSheet = workbook.Sheets[worksheetName];
      const excelData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: null, raw: false });
      const headers: string[] = excelData[0];
      const dataArray: any[] = [];

      for (let i = 1; i < excelData.length; i++) {
        const obj: any = {};
        for (let j = 0; j < headers.length; j++) {
          obj[headers[j]] = excelData[i][j];
        }
        dataArray.push(obj);
      }

      this.resul = {
        "array": dataArray
      };

      console.log(this.resul);
    };

    reader.readAsArrayBuffer(file);
  }


  subirDatosMasivos() {

      this.service.importData(this.resul).subscribe(data => {
          console.log(this.resul)
          this.successfulMessage1('added');
          this.getAllLiquidaciones();
        },
        (error) => {
          this.errorMessage = error.message;
          this.failedMessage('error');
          this.loading = false;
        },)



  }

}
