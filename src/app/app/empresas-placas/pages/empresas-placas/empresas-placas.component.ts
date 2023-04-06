import {Component, ViewChild} from '@angular/core';
import {Liquidacion} from "../../../liquidaciones_/model/liquidacion";
import {NgForm} from "@angular/forms";
import {LiquidacionesService} from "../../../liquidaciones_/services/liquidaciones.service";
import {Router} from "@angular/router";
import {EmpresasPlacasService} from "../../services/empresas-placas.service";
import * as XLSX from 'xlsx';
import {EmpresasPlacas} from "../../model/empresas-placas";
@Component({
  selector: 'app-empresas-placas',
  templateUrl: './empresas-placas.component.html',
  styleUrls: ['./empresas-placas.component.css']
})
export class EmpresasPlacasComponent {
  selectedFileName!: string | null;
  uploadedFiles: any[] = [];
  result: any = {};
  liquidacionData: Liquidacion;
  dataSource: EmpresasPlacas[] = [];
  errorMessage:string = '';
  loading:boolean = false;

  constructor(private service: EmpresasPlacasService,
              private router: Router
  ) {
    this.liquidacionData = {} as Liquidacion;
  }
  ngOnInit(): void {
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    console.log(this.dataSource.length);
    this.loading = true;
    this.service.getAll().subscribe((response: any) => {
      this.dataSource = response;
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
        this.getAllLiquidaciones();
      },
      (error) => {
        this.loading = false;
      },
    )
  }

  onUpload(event: any): void {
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

      this.result = {
        "array": dataArray
      };

      console.log(this.result);
    };

    reader.readAsArrayBuffer(file);
  }

  subirDatosMasivos() {
    this.service.importData(this.result).subscribe(data => {
        console.log(this.result)
        this.getAllLiquidaciones();
      },
      (error) => {
        this.errorMessage = error.message;
        this.loading = false;
      },)
  }

}
