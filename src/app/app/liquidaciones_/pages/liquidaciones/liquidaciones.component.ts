import {Component, ViewChild} from '@angular/core';
import {Viaje} from "../../../viajes/model/viaje";
import {NgForm} from "@angular/forms";
import {ViajesService} from "../../../viajes/services/viajes.service";
import {Router} from "@angular/router";
import {Liquidacion} from "../../model/liquidacion";
import {LiquidacionesService} from "../../services/liquidaciones.service";
import {Empresa} from "../../model/empresa";
import jsPDF from 'jspdf';
import {Image} from "../../../viajes/model/image";
@Component({
  selector: 'app-liquidacion.ts',
  templateUrl: './liquidaciones.component.html',
  styleUrls: ['./liquidaciones.component.css']
})
export class LiquidacionesComponent {
  liquidacionData: Liquidacion;
  dataSource: Liquidacion[] = [];
  errorMessage:string = '';
  loading:boolean = false;
  dataEmpresa!: Empresa;


  constructor(private service: LiquidacionesService,
              private router: Router,
              ) {
    this.liquidacionData = {} as Liquidacion;
  }
  ngOnInit(): void {
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    this.loading = true;
    this.service.getAll().subscribe((response: any) => {
      this.dataSource = response;
      this.loading = false;
    });
  }
  Editar(liquidacion:Liquidacion):void{
    localStorage.setItem("idLiquidacion",liquidacion.id.toString());
    this.router.navigate(["editar-liquidaciones"]);
  }
  Eliminar(ruc:string){
    this.loading = true;

    this.service.deleteEmpresaLiquidacion(ruc).subscribe(data => {
        this.getAllLiquidaciones();
      },
      (error) => {
        this.errorMessage = error.message;
        this.loading = false;
      },
    )
  }

  getSeverity (liquidacion:Liquidacion) {
    switch (liquidacion.estado_factura) {
      case 'PAGADO':
        return 'success';
      case 'PENDIENTE':
        return 'warning';
      default:
        return '';
    }
  }
  generatePDF(ruc:string) {
    this.service.getEmpresa(ruc).subscribe((response: any) => {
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

        pdf.save(`empresa:${ruc}/viajes:${nViajes}.pdf`);
      } else {
        console.warn('No se encontraron viajes para generar el PDF.');
      }
    });
  }

}
