import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {Viaje} from "../../model/viaje";
import {MatTableDataSource} from "@angular/material/table";
import {MatSort} from "@angular/material/sort";
import {MatPaginator} from "@angular/material/paginator";
import {NgForm} from "@angular/forms";
import { ViajesService} from "../../services/viajes.service";
import { Router } from '@angular/router';
import {MatSnackBar} from "@angular/material/snack-bar";
import jsPDF from 'jspdf';
import {Image} from "../../model/image";
@Component({
  selector: 'app-viajes',
  templateUrl: './viajes.component.html',
  styleUrls: ['./viajes.component.css']
})
export class ViajesComponent implements AfterViewInit{
  viajeData: Viaje;
  dataSource: MatTableDataSource<any>;
  data!: Viaje[];
  errorMessage:string = '';
  loading:boolean = false;
  displayedColumns: string[] = ['index', 'fecha', 'empresaRuc', 'noGuiaRemision', 'guiaEdcotrans',
    'guiaTerceros', 'tracto', 'tolva',  'conductor', 'ticket', 'pesoBruto', 'tara', 'pesoNeto',
    'balCliente', 'observacion', 'actions'];




  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private viajesService: ViajesService, private router: Router,
              private _snackBar: MatSnackBar,) {
    this.viajeData = {} as Viaje;
    this.dataSource = new MatTableDataSource<any>();

  }
  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.getAllViajes();

  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


  getAllViajes() {
    this.loading = true;
    this.viajesService.getAll().subscribe((response: any) => {
      this.dataSource.data = response;
      this.data = response;

      this.loading = false;
    });
  }
  Editar(viaje:Viaje):void{
    localStorage.setItem("id",viaje.id.toString());
    this.router.navigate(["editar-viaje"]);
  }
  EliminarViaje(id:number){
    this.loading = true;

    this.viajesService.delete(id).subscribe(data => {
        this.successfulMessage('deleted');
        this.getAllViajes();
      },
      (error) => {
        this.errorMessage = error.message;
        this.failedMessage('error');
        this.loading = false;
      },
    )
  }

  //PDF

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


  successfulMessage(text: string) {
    this._snackBar.open(`Viaje eliminado exitosamente`,'', {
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
