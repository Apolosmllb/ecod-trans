import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {Router} from "@angular/router";
import {Viaje} from "../../../../viajes/model/viaje";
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
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      ruc: ['', Validators.required],
      operativo: ['', Validators.required],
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
      operativo: this.updateForm.value.operativo,

    }
    if (this.idViaje != null) {
      this.service.update(this.idViaje, empresasPlacasUpdate).subscribe(data => {
          this.router.navigate(['/empresas-placas']);
        },
        (error) => {
          this.errorMessage = error.message;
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
            operativo: viaje.operativo,

          },)
        this.loading = false;
      },
      (error) => {
        this.errorMessage = error.message;
        this.loading = false;
        this.inputValue = '';
      },
    )
  }

}
