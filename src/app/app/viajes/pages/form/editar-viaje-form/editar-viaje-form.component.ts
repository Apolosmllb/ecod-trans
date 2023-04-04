import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ViajesService} from "../../../services/viajes.service";
import {Viaje} from "../../../model/viaje";
import {Image} from "../../../model/image";
import {ViajeUpdate} from "../../../model/viajeUpdate";

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}



@Component({
  selector: 'app-editar-viaje-form',
  templateUrl: './editar-viaje-form.component.html',
  styleUrls: ['./editar-viaje-form.component.css']
})
export class EditarViajeFormComponent {

  imagenes: Image[] = [];

  file1!:File | null;
  file2!:File | null;
  file3!:File | null;

  primeraImagen: string = '';
  segundaImagen: string = '';
  terceraImagen: string = '';

  viaje!:Viaje | undefined;
  loading:boolean = false;
  updateForm!:FormGroup;
  errorMessage: string = '';
  idViaje:number | undefined = 0;
  inputValue = '';
  constructor(private formBuilder: FormBuilder,
              private viajesService:ViajesService,
              private _snackBar: MatSnackBar,
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      fecha: ['', Validators.required],
      empresaRuc: ['', Validators.required],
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
  ngOnInit() {
    this.findArticle();

  }

  updateArticle () {
    this.loading = true;
    const id = 0;


    const viajeUpdate: ViajeUpdate = {
      id: this.updateForm.value.id,
      fecha: this.updateForm.value.fecha,
      noGuiaRemision: this.updateForm.value.noGuiaRemision,
      guiaEdcotrans: this.updateForm.value.guiaEdcotrans,
      guiaTerceros: this.updateForm.value.guiaTerceros,
      tracto: this.updateForm.value.tracto,
      tolva: this.updateForm.value.tolva,
      conductor: this.updateForm.value.conductor,
      ticket: this.updateForm.value.ticket,
      pesoBruto: this.updateForm.value.pesoBruto,
      tara: this.updateForm.value.tara,
      pesoNeto: this.updateForm.value.pesoNeto,
      balCliente: this.updateForm.value.pesoNeto,
      observacion: this.updateForm.value.observacion,
      guiaImages: this.imagenes,
    }
    console.log(viajeUpdate)

    if (this.idViaje != null) {
      this.viajesService.create(viajeUpdate).subscribe(data => {
          this.successfulMessage('updated');
          this.router.navigate(['/viajes']);
        },
        (error) => {
          this.errorMessage = error.message;
          this.failedMessage('error');
          this.loading = false;
        })
    }
  }

 findArticle(){
   let id=localStorage.getItem("id");


      this.viajesService.getById(Number(id)).subscribe(
        viaje => {
          this.viaje = viaje;
          console.log(viaje);
          if (viaje.guiaImages !== undefined) {
            this.imagenes = viaje.guiaImages;
          }

          this.idViaje = viaje.id,
            this.updateForm.setValue({
              id: viaje.id,
              fecha: viaje.fecha,
              empresaRuc: viaje.empresaRuc,
              noGuiaRemision: viaje.noGuiaRemision,
              guiaEdcotrans: viaje.guiaEdcotrans,
              guiaTerceros: viaje.guiaTerceros,
              tracto: viaje.tracto,
              tolva: viaje.tolva,
              conductor: viaje.conductor,
              ticket: viaje.ticket,
              pesoBruto: viaje.pesoBruto,
              tara: viaje.tara,
              pesoNeto: viaje.pesoNeto,
              balCliente: viaje.balCliente,
              observacion: viaje.observacion,
            },)


          this.loading = false;
        },
        (error) => {
          this.errorMessage = error.message;
          this.failedMessage('error');
          this.loading = false;
          this.inputValue = '';
        },
      )





  }

//imagenes logica

  //Selección imagenes
    primeraImagenSeleccionada(event: Event) {
      console.log(event);
      const inputElement = event.target as HTMLInputElement;
      this.file1 = inputElement?.files?.[0] || null;
      if (this.file1 ) {
        const reader = new FileReader();
        reader.readAsDataURL(this.file1);
        reader.onload = () => {
          const imagen = {
            tipo_guia:'GR',
            url: reader.result as string
          };
          let index = this.imagenes?.findIndex(img => img.tipo_guia === 'GR');
          if (typeof index !== 'undefined' && index !== -1) {
            this.imagenes[index] = imagen;
          } else {
            this.imagenes?.push(imagen);
          }
          console.log(this.imagenes)
        };
      }

    }
    segundaImagenSeleccionada(event: Event) {
      console.log(event);
      const inputElement = event.target as HTMLInputElement;
      this.file2 = inputElement?.files?.[0] || null;

      if (this.file2 ) {
        const reader = new FileReader();
        reader.readAsDataURL(this.file2);
        reader.onload = () => {
          const imagen = {
            tipo_guia:'GT',
            url:  reader.result as string
          };
          let index = this.imagenes?.findIndex(img => img.tipo_guia === 'GT');
          if (typeof index !== 'undefined' && index !== -1) {
            this.imagenes[index] = imagen;
          } else {
            this.imagenes?.push(imagen);
          }
          console.log(this.imagenes)

        };
      }
    }
    terceraImagenSeleccionada(event: Event) {
      console.log(event);
      const inputElement = event.target as HTMLInputElement;
      this.file3 = inputElement?.files?.[0] || null;

      if (this.file3 ) {
        const reader = new FileReader();
        reader.readAsDataURL(this.file3);
        reader.onload = () => {
          const imagen = {
            tipo_guia:'TB',
            url:  reader.result as string
          };
          let index = this.imagenes?.findIndex(img => img.tipo_guia === 'TB');
          if (typeof index !== 'undefined' && index !== -1) {
            this.imagenes[index] = imagen;
          } else {
            this.imagenes?.push(imagen);
          }
          console.log(this.imagenes)
        };
      }
    }

  getImageUrl(tipo_guia: string): string | undefined {
    const img = this.imagenes.find(img => img.tipo_guia === tipo_guia);
    if (img) {
      return img.url;
    } else if (this.viaje && this.viaje.guiaImages) {
      const viajeImg = this.viaje.guiaImages.find(img => img.tipo_guia === tipo_guia);
      return viajeImg ? viajeImg.url : undefined;
    }
    return undefined;
  }



//funciones del form
  successfulMessage(text: string) {
    this._snackBar.open(`Viaje Actualizado Correctamente`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }
  failedMessage(text: string) {
    this._snackBar.open(`${this.errorMessage}`,'', {
      duration: 1000,
      verticalPosition: 'top',
      politeness:'polite'
    });
  }
  tiles: Tile[] = [
    {text: 'img-1', cols: 2, rows: 1, color: '#939393'},
    {text: 'img-2', cols: 1, rows: 1, color: 'lightgray'},
    {text: 'img-3', cols: 1, rows: 1, color: 'lightgray'},
  ];

}
