import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {Viaje} from "../../model/viaje";
import {ViajesService} from "../../services/viajes.service";
import {Router} from '@angular/router';
import jsPDF from 'jspdf';
import {Image} from "../../model/image";
import * as XLSX from "xlsx";
import {Table} from "primeng/table";
import {LazyLoadEvent} from "primeng/api";
import {ErrorMessagesService} from "../../../shared/services/error-messages/error-messages.service";


@Component({
  selector: 'app-viajes',
  templateUrl: './viajes.component.html',
  styleUrls: ['./viajes.component.css']
})
export class ViajesComponent {

  stateOptions: any[] = [{label: 'Off', value: 'off', icon: 'pi pi-lock'}, {
    label: 'On',
    value: 'on',
    icon: 'pi pi-lock-open'
  }];
  value1: string = 'off';
  dataSource: Viaje[] = [];
  isLoading: boolean = false;
  headers = ['fecha', 'empresaRuc', 'noGuiaRemision', 'guiaEdcotrans',
    'guiaTerceros', 'tracto', 'tolva', 'conductor', 'ticket', 'pesoBruto',
    'tara', 'pesoNeto', 'balCliente', 'observacion', 'operativo'];
  excludeAttributes = ['guiaImages', 'user', 'id'];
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
              private errorMessagesService:ErrorMessagesService,
              private router: Router) {

  }

  @ViewChild('dt1') table!: Table;


  ngOnInit(){
    this.getViajes();
  }

  /*async loadData($event: LazyLoadEvent = {rows: 10, first:0}) {
    this.loading = true;
    let firt = 0;
    if($event.first && $event.rows)  firt = ($event.first)/$event.rows;
    this.viajesService.getAllByPagination($event.rows,  firt).subscribe(
      (viajes:any) =>{
        this.loading = false;
        this.dataSource = viajes.data ;
        this.totalRecords = viajes.total;
        this.stopLoading();
      }
    )
  }*/

  getViajes(){
    this.startLoading();
    this.viajesService.getAll().subscribe( (response:any)=>{
      this.dataSource = response;
      this.stopLoading();
    }, (error) => {
      this.errorMessagesService.showError(error.message);
    })
  }

  Editar(viaje: Viaje): void {
    localStorage.setItem("idViaje", viaje.id.toString());
    this.router.navigate(["editar-viaje"]);
  }

  EliminarViaje(id: number) {
    this.startLoading();
    this.viajesService.delete(id).subscribe({
      next: () => this.getViajes(),
      error: (error) => {
        this.errorMessagesService.showError(error.message);
        this.stopLoading();
      }
    });
  }


  generatePDF(id: number) {
    this.startLoading();
    this.viajesService.getById(id).subscribe( {
      next: (v) =>{
        const data = v.guiaImages;
        if (data) {
          const pdf = new jsPDF();
          const pixelsToPoints = (pixels: number) => (pixels * 72) / 96;

          data.forEach((image: Image, index: number) => {
            const imgData = image.url;
            const imgType = 'JPEG';

            const imgElement = new Image();
            imgElement.src = imgData;

            imgElement.onload = () => {
              const maxWidth = 180;
              const maxHeight = 180;
              let imgWidth = pixelsToPoints(imgElement.naturalWidth);
              let imgHeight = pixelsToPoints(imgElement.naturalHeight);

              if (imgWidth > maxWidth || imgHeight > maxHeight) {
                const ratio = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
                imgWidth *= ratio;
                imgHeight *= ratio;
              }
              if (index > 0) {
                pdf.addPage();
              }
              pdf.addImage(imgData, imgType, 10, 10, imgWidth, imgHeight);
              if (index === data.length - 1) {
                pdf.save('Ruc.pdf');
              }
            };
          });
        }

      },
      error: (e) => this.errorMessagesService.showError(e.message),
      complete: () => this.stopLoading(),
    });
  }



  exportarExcel() {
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
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData, {header: headers, skipHeader: false});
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


}
