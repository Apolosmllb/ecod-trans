import {Component, ViewChild} from '@angular/core';
import {Viaje} from "../../../viajes/model/viaje";
import {Router} from "@angular/router";
import {Liquidacion} from "../../model/liquidacion";
import {LiquidacionesService} from "../../services/liquidaciones.service";
import {Empresa} from "../../model/empresa";
import jsPDF from 'jspdf';
import {Image} from "../../../viajes/model/image";
import {Table} from "primeng/table";
import {EmpresasService} from "../../services/empresas.service";
import {ErrorMessagesService} from "../../../shared/services/error-messages/error-messages.service";

@Component({
  selector: 'app-liquidacion.ts',
  templateUrl: './liquidaciones.component.html',
  styleUrls: ['./liquidaciones.component.css']
})
export class LiquidacionesComponent {
  isLoading: boolean = false;
  liquidacionData: Liquidacion;
  dataSource: Liquidacion[] = [];
  stateOptions: any[] = [{label: 'Off', value: 'off', icon: 'pi pi-lock'}, {
    label: 'On',
    value: 'on',
    icon: 'pi pi-lock-open'
  }];
  value1: string = 'off';
  dataEmpresa!: Empresa;
  globalFilterFields: string[] = [
    'fecha',
    'ruc',
    'razon_social',
    'no_viajes',
    'total',
    'operativo',
    'estado_factura'
  ];

  constructor(private service: LiquidacionesService,
              private serviceEmpresa: EmpresasService,
              private errorMessageSerivce: ErrorMessagesService,
              private router: Router,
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
    }, (error) => {
      this.errorMessageSerivce.showError(error.message);
      this.stopLoading();
    });
  }

  Editar(liquidacion: Liquidacion): void {
    localStorage.setItem("idLiquidacion", liquidacion.id.toString());
    this.router.navigate(["editar-liquidaciones"]);
  }

  Eliminar(id: number) {
    this.startLoading();

    this.serviceEmpresa.delete(id).subscribe(data => {
        this.getAllLiquidaciones();
      },
      (error) => {
        this.errorMessageSerivce.showError(error.message);
        this.stopLoading();
      },
    )
  }

  getSeverity(liquidacion: Liquidacion) {
    switch (liquidacion.estado_factura) {
      case 'PAGADO':
        return 'success';
      case 'PENDIENTE':
        return 'warning';
      default:
        return '';
    }
  }

  generatePDF(id: number) {
    this.serviceEmpresa.getById(id).subscribe((response: any) => {
      this.dataEmpresa = response;

      if (this.dataEmpresa.viajes && this.dataEmpresa.viajes.length > 0) {
        const pdf = new jsPDF();

        this.dataEmpresa.viajes.forEach((viaje: Viaje, viajeIndex: number) => {
          if (viaje.guiaImages && viaje.guiaImages.length > 0) {
            viaje.guiaImages.forEach((image: Image, imageIndex: number) => {
              const imgData = image.url;
              let imgType = 'JPEG';

              // Extraer el formato de la imagen de la cadena en base64
              const base64Header = imgData.substring(0, 30).toLowerCase();
              if (base64Header.includes('png')) {
                imgType = 'PNG';
              }

              if (viajeIndex > 0 || imageIndex > 0) {
                pdf.addPage();
              }

              pdf.addImage(imgData, imgType, 10, 10, 180, 180);
            });
          } else {
            console.warn('No se encontraron imágenes para el viaje', viajeIndex);
          }
        });
        let nViajes: string = JSON.stringify(this.dataEmpresa.viajes.length, null, 2);

        pdf.save(`empresa:${id}/viajes:${nViajes}.pdf`);
      } else {
        console.warn('No se encontraron viajes para generar el PDF.');
      }
    });
  }

  applyFilterGlobal(event: any, matchMode: string): void {
    this.table.filterGlobal(event.target.value, matchMode);
  }

  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }

}
