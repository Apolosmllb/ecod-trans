import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {Router} from "@angular/router";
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
              private router: Router)
  {
    this.addForm = this.formBuilder.group({
      ruc: ['', Validators.required],
      razon_social: ['', Validators.required],
      tracto: ['', Validators.required],
      tolva: ['', Validators.required],
      operativo: ['', Validators.required],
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
      operativo: this.addForm.value.operativo,


    }
    this.service.create(empresPlacasAdd).subscribe(data => {
        console.log(empresPlacasAdd)
        this.router.navigate(['/empresas-placas']);
      },
      (error) => {
        this.errorMessage = error.message;
        this.resetForm();
        this.loading = false;
      },)
  }

  resetForm (){
    this.addForm.reset();
  }

}
