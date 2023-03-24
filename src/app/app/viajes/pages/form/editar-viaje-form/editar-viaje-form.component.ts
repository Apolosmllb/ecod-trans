import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ViajesService} from "../../../services/viajes.service";
import {Viaje} from "../../../model/viaje";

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
    const viajeUpdate: Viaje = {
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
    }
    if (this.idViaje != null) {
      this.viajesService.update(this.idViaje, viajeUpdate).subscribe(data => {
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
