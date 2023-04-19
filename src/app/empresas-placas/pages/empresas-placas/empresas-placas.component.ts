import {Component, ViewChild} from '@angular/core';
import {Liquidacion} from "../../../liquidaciones_/model/liquidacion";
import {Router} from "@angular/router";
import {EmpresasPlacasService} from "../../services/empresas-placas.service";
import * as XLSX from 'xlsx';
import {EmpresasPlacas} from "../../model/empresas-placas";
import {ConfirmationService, ConfirmEventType, MessageService} from "primeng/api";
import {Table} from "primeng/table";
import {ErrorMessagesService} from "../../../shared/services/error-messages/error-messages.service";
@Component({
  selector: 'app-empresas-placas',
  templateUrl: './empresas-placas.component.html',
  styleUrls: ['./empresas-placas.component.css']
})
export class EmpresasPlacasComponent {
  selectedFileName!: string | null;
  result: any = {};
  liquidacionData: Liquidacion;
  dataSource: EmpresasPlacas[] = [];
  errorMessage:string = '';
  isLoading: boolean = false;

  constructor(private service: EmpresasPlacasService,
              private router: Router,
              private confirmationService: ConfirmationService,
              private  errorMessagesService: ErrorMessagesService,
              private messageService:MessageService,
  ) {
    this.liquidacionData = {} as Liquidacion;
  }
  @ViewChild('dt1') table!: Table;

  ngOnInit(): void {
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    this.startLoading();
    this.service.getAll().subscribe((response: any) => {
      this.dataSource = response;
      this.stopLoading();
    });
  }
  Editar(liquidacion:Liquidacion):void{
    localStorage.setItem("id",liquidacion.id.toString());
    this.router.navigate(["editar-empresas-placas"]);
  }
  Eliminar(id:number){
    this.startLoading();

    this.service.delete(id).subscribe(data => {
        this.getAllLiquidaciones();
      },
      (error) => {
        this.stopLoading();
      },
    )
  }
  eliminarTodo(){
    this.startLoading();
    this.service.deleteAll().subscribe( data =>{
      this.getAllLiquidaciones();
    },
      (error) => {
        this.stopLoading();
      }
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
    };
    reader.readAsArrayBuffer(file);
  }
  subirDatosMasivos() {
    this.startLoading();
    this.service.importData(this.result).subscribe(data => {
        this.getAllLiquidaciones();
      },
      (error) => {
        this.showError(error.message);
        this.stopLoading();
      },)
  }
  startLoading() {
    this.isLoading = true;
  }
  stopLoading() {
    this.isLoading = false;
  }
  showError(errorMessage: string) {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: errorMessage,
    });
  }


    confirm2() {
    this.confirmationService.confirm({
      message: 'Desea eliminar toda los datos de unidad realciones tolva?',
      header: 'Confirmación de Eliminación',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.messageService.add({ severity: 'info', summary: 'Confirmado', detail: 'Selección aplicada' });
        this.eliminarTodo();
      },
      reject: (type:any) => {
        switch (type) {
          case ConfirmEventType.REJECT:
            this.messageService.add({ severity: 'error', summary: 'Cancelado', detail: 'Haz cancelado' });
            break;
          case ConfirmEventType.CANCEL:
            this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You have cancelled' });
            break;
        }
      }
    });
  }
}
