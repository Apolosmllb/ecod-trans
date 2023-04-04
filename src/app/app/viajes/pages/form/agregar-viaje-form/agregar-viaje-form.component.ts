import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {ViajeAdd} from "../../../model/viajeAdd";
import {ViajesService} from "../../../services/viajes.service";
import {DomSanitizer} from "@angular/platform-browser";
import {Image} from "../../../model/image";
import {isMaterialExportDeclaration} from "@angular/cdk/schematics";

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}



@Component({
  selector: 'app-agregar-viaje-form',
  templateUrl: './agregar-viaje-form.component.html',
  styleUrls: ['./agregar-viaje-form.component.css']
})
export class AgregarViajeFormComponent{
  imagenes: Image[] = [];

  imgAux!: Image;
  cont:number = 0;
  file1!:File | null;
  file2!:File | null;
  file3!:File | null;
  viajeID!: number;
  primeraImagen: string = '';
  segundaImagen: string = '';
  terceraImagen: string = '';
  public previsualizacion!: string;
  public archivos: any = []
  public loadingImg!: boolean;
  loading:boolean = false;
  addForm!:FormGroup;
  errorMessage: string = '';

  constructor(private formBuilder: FormBuilder,
              private viajesService:ViajesService,

              private _snackBar: MatSnackBar,
              private router: Router,
              private sanitizer: DomSanitizer)
  {
    this.addForm = this.formBuilder.group({
      fecha: ['', Validators.required],
      noGuiaRemision: ['', Validators.required],
      guiaEdcotrans: ['', Validators.required],
      guiaTerceros: ['', Validators.required],
      tracto: ['', Validators.required],
      tolva: ['', Validators.required],
      conductor: ['', Validators.required],
      ticket: ['', Validators.required],
      pesoBruto: ['', Validators.required],
      tara: ['', Validators.required],
      pesoNeto: ['', Validators.required],
      balCliente: ['', Validators.required],
      observacion: [''],
    })
  }

  addArticle () {
    if(this.imagenes.length === 0) {
      const imagen1: Image = {url: this.primeraImagen, tipo_guia: 'GR'};
      const imagen2: Image = {url: this.segundaImagen, tipo_guia: 'GT'};
      const imagen3: Image = {url: this.terceraImagen, tipo_guia: 'TB'};
      this.imagenes.push(imagen1);
      this.imagenes.push(imagen2);
      this.imagenes.push(imagen3);
    }
    console.log(this.imagenes);
    this.loading = true;
    const viajeToAdd: ViajeAdd = {
      fecha: this.addForm.value.fecha,
      noGuiaRemision: this.addForm.value.noGuiaRemision,
      guiaEdcotrans: this.addForm.value.guiaEdcotrans,
      guiaTerceros: this.addForm.value.guiaTerceros,
      tracto: this.addForm.value.tracto,
      tolva: this.addForm.value.tolva,
      conductor: this.addForm.value.conductor,
      ticket: this.addForm.value.ticket,
      pesoBruto: this.addForm.value.pesoBruto,
      tara: this.addForm.value.tara,
      pesoNeto: this.addForm.value.pesoNeto,
      balCliente: this.addForm.value.balCliente,
      observacion: this.addForm.value.observacion,
      guiaImages: this.imagenes,
    }
    if(!(Object.values(viajeToAdd).length === 0)){
      this.failedMessage('error');
    } // true)
    console.log(viajeToAdd);
    this.viajesService.create(viajeToAdd).subscribe(data => {
        this.successfulMessage('added');
        localStorage.setItem("idViaje",String(data.id));
        this.router.navigate(['/viajes']);
      },
      (error) => {
        this.errorMessage = error.message;
        this.failedMessage('error');
        this.resetForm();
        this.loading = false;
      },)
  }





  //Selección imagenes
  primeraImagenSeleccionada(event: Event) {
    console.log(event);
    const inputElement = event.target as HTMLInputElement;
    this.file1 = inputElement?.files?.[0] || null;
    if (this.file1) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file1);
      reader.onload = () => {
        this.primeraImagen = reader.result as string;
        //limpiar img antigua
        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'GR');
        const imgAux:Image = {
          url:this.primeraImagen ,
          tipo_guia: 'GR',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
        console.log(this.imagenes);
      };
    }
  }

  segundaImagenSeleccionada(event: Event) {
    console.log(event);
    const inputElement = event.target as HTMLInputElement;
    this.file2 = inputElement?.files?.[0] || null;

    if (this.file2) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file2);
      reader.onload = () => {
        this.segundaImagen = reader.result as string;
        //limpiar img antigua
        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'GT');
        const imgAux:Image = {
          url:this.segundaImagen,
          tipo_guia: 'GT',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
        console.log(this.imagenes);
      };
    }
  }

  terceraImagenSeleccionada(event: Event) {
    console.log(event);
    const inputElement = event.target as HTMLInputElement;
    this.file3 = inputElement?.files?.[0] || null;

    if (this.file3) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file3);
      reader.onload = () => {
        this.terceraImagen = reader.result as string;
        //limpiar img antigua
        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'TB');
        const imgAux:Image = {
          url:this.terceraImagen,
          tipo_guia: 'TB',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
        console.log(this.imagenes);
      };
    }
  }




  //Funciones del form

  resetForm (){
    this.addForm.reset();
  }
  failedMessage1(text: string) {
    this._snackBar.open(`Llene los campos faltantes`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }
  successfulMessage(text: string) {
    this._snackBar.open(`Viaje agregado exitosamente`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }

  failedMessage(text: string) {
    this._snackBar.open(`A ocurrido un error en servidor, intente de nuevo`,'', {
      duration: 2000,
      horizontalPosition: 'right',
    });
  }


}

