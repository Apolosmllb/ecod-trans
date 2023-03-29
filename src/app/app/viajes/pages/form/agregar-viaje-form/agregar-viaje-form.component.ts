import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {ViajeAdd} from "../../../model/viajeAdd";
import {ViajesService} from "../../../services/viajes.service";
import {DomSanitizer} from "@angular/platform-browser";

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

    }
    this.viajesService.create(viajeToAdd).subscribe(data => {
        this.successfulMessage('added');
        this.router.navigate(['/viajes']);
      },
      (error) => {
        this.errorMessage = error.message;
        this.failedMessage('error');
        this.resetForm();
        this.loading = false;
      },)
  }

  resetForm (){
    this.addForm.reset();
  }
  successfulMessage(text: string) {
    this._snackBar.open(`Viaje agregado exitosamente`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }

  failedMessage(text: string) {
    this._snackBar.open(`${this.errorMessage}`,'', {
      duration: 2000,
      verticalPosition: 'top',
      politeness:'polite'
    });
  }

  tiles: Tile[] = [
    {text: 'agregar-img-1', cols: 2, rows: 1, color: 'lightgray'},
    {text: 'agregar-img-2', cols: 1, rows: 1, color: 'lightgray'},
    {text: 'agregar-img-3', cols: 1, rows: 1, color: 'lightgray'},
  ];


  //Sección imagenes

  primeraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const file: File | null = inputElement?.files?.[0] || null;
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.primeraImagen = reader.result as string;
      };
    }
  }
  segundaImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const file: File | null = inputElement?.files?.[0] || null;
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.segundaImagen = reader.result as string;
      };
    }
  }
  terceraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const file: File | null = inputElement?.files?.[0] || null;
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.terceraImagen = reader.result as string;
      };
    }
  }



  /**
   * Limpiar imagen
   */

  clearImage(): any {
    this.previsualizacion = '';
    this.archivos = [];
  }



  /**
   * Subir archivo
   */







}

