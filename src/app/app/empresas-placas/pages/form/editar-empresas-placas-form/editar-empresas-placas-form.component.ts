import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {Viaje} from "../../../../viajes/model/viaje";
import {Tile} from "../../../../viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {EmpresasPlacasService} from "../../../services/empresas-placas.service";
import {EmpresasPlacas} from "../../../model/empresas-placas";

@Component({
  selector: 'app-editar-empresas-placas-form',
  templateUrl: './editar-empresas-placas-form.component.html',
  styleUrls: ['./editar-empresas-placas-form.component.css']
})
export class EditarEmpresasPlacasFormComponent {
  loading:boolean = false;
  updateForm!:FormGroup;
  errorMessage: string = '';
  idViaje:number | undefined = 0;
  inputValue = '';
  constructor(private formBuilder: FormBuilder,
              private service:EmpresasPlacasService,
              private _snackBar: MatSnackBar,
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      ruc: ['', Validators.required],
      razon_social: ['', Validators.required],
      tracto: ['', Validators.required],
      tolva: ['', Validators.required],
    })
  }
  ngOnInit() {
    this.findArticle();

  }

  updateArticle () {
    this.loading = true;
    const id = 0;
    const empresasPlacasUpdate: EmpresasPlacas = {
      id: this.updateForm.value.id,
      ruc: this.updateForm.value.ruc,
      razon_social: this.updateForm.value.razon_social,
      tracto: this.updateForm.value.tracto,
      tolva: this.updateForm.value.tolva,

    }
    if (this.idViaje != null) {
      this.service.update(this.idViaje, empresasPlacasUpdate).subscribe(data => {
          this.successfulMessage('updated');
          this.router.navigate(['/empresas-placas']);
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


    this.service.getById(Number(id)).subscribe(
      viaje => {
        this.idViaje = viaje.id,
          this.updateForm.setValue({
            id: viaje.id,
            ruc: viaje.ruc,
            razon_social: viaje.razon_social,
            tracto: viaje.tracto,
            tolva: viaje.tolva,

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
    this._snackBar.open(`Actualizado Correctamente`,'', {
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
