import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {Tile} from "../../../../viajes/pages/form/agregar-viaje-form/agregar-viaje-form.component";
import {EmpresasPlacas} from "../../../model/empresas-placas";
import {EmpresasPlacasService} from "../../../services/empresas-placas.service";

@Component({
  selector: 'app-agregar-empresas-placas-form',
  templateUrl: './agregar-empresas-placas-form.component.html',
  styleUrls: ['./agregar-empresas-placas-form.component.css']
})
export class AgregarEmpresasPlacasFormComponent {
  loading:boolean = false;
  addForm!:FormGroup;
  errorMessage: string = '';

  constructor(private formBuilder: FormBuilder,
              private service:EmpresasPlacasService,

              private _snackBar: MatSnackBar,
              private router: Router)
  {
    this.addForm = this.formBuilder.group({
      ruc: ['', Validators.required],
      razon_social: ['', Validators.required],
      tracto: ['', Validators.required],
      tolva: ['', Validators.required],
    })
  }

  addArticle () {
    this.loading = true;
    const empresPlacasAdd: EmpresasPlacas = {
      id: this.addForm.value.id,
      ruc: this.addForm.value.ruc,
      razon_social: this.addForm.value.razon_social,
      tracto: this.addForm.value.tracto,
      tolva: this.addForm.value.tolva,


    }
    this.service.create(empresPlacasAdd).subscribe(data => {
      console.log(empresPlacasAdd)
        this.successfulMessage('added');
        this.router.navigate(['/empresas-placas']);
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
    this._snackBar.open(`Empresa por Placa agregado exitosamente`,'', {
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
}
