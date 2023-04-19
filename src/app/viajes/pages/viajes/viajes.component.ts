import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {Viaje} from "../../model/viaje";
import { ViajesService} from "../../services/viajes.service";
import { Router } from '@angular/router';
import jsPDF from 'jspdf';
import {Image} from "../../model/image";
import html2canvas from 'html2canvas';
import * as XLSX from "xlsx";
import {Table} from "primeng/table";
import {InputTextModule} from 'primeng/inputtext';
import {MessageService} from "primeng/api";


@Component({
  selector: 'app-viajes',
  templateUrl: './viajes.component.html',
  styleUrls: ['./viajes.component.css']
})
export class ViajesComponent {
  viajeData: Viaje;
  stateOptions: any[] = [{label: 'Off', value: 'off', icon: 'pi pi-lock'}, {label: 'On', value: 'on', icon: 'pi pi-lock-open'}];
  value1: string = 'off';
  dataSource: Viaje[] = [];
  errorMessage:string = '';
  isLoading: boolean = false;
  headers = ['fecha','empresaRuc', 'noGuiaRemision', 'guiaEdcotrans',
    'guiaTerceros','tracto', 'tolva', 'conductor', 'ticket','pesoBruto',
    'tara','pesoNeto','balCliente','observacion', 'operativo'];
  excludeAttributes = ['guiaImages','user', 'id'] ;
  globalFilterFields: string[] = [
    'fecha',
    'empresaRuc',
    'noGuiaRemision',
    'guiaEdcotrans',
    'guiaTerceros',
    'tracto',
    'tolva',
    'conductor',
    'ticket',
    'pesoBruto',
    'tara',
    'pesoNeto',
    'balCliente',
    'observacion',
    'operativo',
    'user.nombre',
  ];
  constructor(private viajesService: ViajesService,
              private messageService: MessageService,
              private router: Router) {
    this.viajeData = {} as Viaje;

  }
  @ViewChild('dt1') table!: Table;

  ngOnInit(): void {
    this.getAllViajes();
  }

  getAllViajes() {
    this.startLoading();
    this.viajesService.getAll().subscribe((response: any) => {
      this.dataSource = response;
      this.stopLoading();
    });
  }
  Editar(viaje:Viaje):void{
    localStorage.setItem("idViaje",viaje.id.toString());
    this.router.navigate(["editar-viaje"]);
  }
  EliminarViaje(id:number){
    this.startLoading();
    this.viajesService.delete(id).subscribe(data => {
        this.getAllViajes();
      },
      (error) => {
        this.showError(error.message)
        this.stopLoading();
      },
    )
  }
  generatePDF(data: Viaje) {
    if (data.guiaImages && data.guiaImages.length > 0){
        const pdf = new jsPDF();

      data.guiaImages?.forEach((image: Image, index: number) => {
        const imgData = image.url;
        let imgType = 'JPEG';
        // Extraer el formato de la imagen de la cadena en base64
        const base64Header = imgData.substring(0, 30).toLowerCase();
        if (base64Header.includes('png')) {
          imgType = 'PNG';
        }
        if (index > 0) {
          pdf.addPage();
        }
        pdf.addImage(imgData, imgType, 10, 10, 180, 180);
      });

      pdf.save(`Ruc_${data.empresaRuc}.pdf`);
    }
  }

  exportarExcel( ){
    this.exportToExcel(this.dataSource, 'ReporteViaje', this.headers, this.excludeAttributes);
  }
  exportToExcel(data: any[], fileName: string, headers: string[], excludeAttributes: string[] = []): void {
    const filteredData = data.map(item => {
      const newItem: Record<string, unknown> = {};
      for (const key in item) {
        if (!excludeAttributes.includes(key)) {
          newItem[key] = item[key];
        }
      }
      return newItem;
    });
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData, { header: headers, skipHeader: false });
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, fileName + '.xlsx');
  }

  startLoading() {
    this.isLoading = true;
  }
  stopLoading() {
    this.isLoading = false;
  }
  applyFilterGlobal(event: any, matchMode: string): void {
    //console.log('Filter value:', event.target.value);
    this.table.filterGlobal(event.target.value, matchMode);
  }
  showError(errorMessage: string) {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: errorMessage,
    });
  }
}
