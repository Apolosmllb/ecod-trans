import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {EmpresasPlacasService} from "../../../../empresas-placas/services/empresas-placas.service";
import {Router} from "@angular/router";
import {EmpresasPlacas} from "../../../../empresas-placas/model/empresas-placas";
import {AdminService} from "../../../services/admin.service";
import {UpdateUser} from "../../../model/update-user";

@Component({
  selector: 'app-editar-usuario-form',
  templateUrl: './editar-usuario-form.component.html',
  styleUrls: ['./editar-usuario-form.component.css']
})
export class EditarUsuarioFormComponent implements OnInit{
  loading:boolean = false;
  updateForm!:FormGroup;
  errorMessage: string = '';
  idViaje:number | undefined = 0;
  inputValue = '';

  activeUser: any[] = [
    {label: 'ACTIVO', value: 1},
    {label: 'INACTIVO', value: 0}
  ];

  rolUser: any[] = [
    {label: 'Admin', value: 'admin'},
    {label: 'Guiero', value: 'guiero'}
  ];


  constructor(private formBuilder: FormBuilder,
              private service:AdminService,
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      nombre: ['', Validators.required],
      rol: ['', Validators.required],
      activo: ['', Validators.required],

    })
  }
  ngOnInit() {
    this.findArticle();
  }

  updateArticle () {
    this.loading = true;
    const id = 0;
    const updateUser: UpdateUser = {
      nombre: this.updateForm.value.nombre,
      rol: this.updateForm.value.rol,
      activo: this.updateForm.value.activo,
    }
    if (this.idViaje != null) {
      this.service.update(this.idViaje, updateUser).subscribe(data => {
          this.router.navigate(['/admin-users']);
        },
        (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        })
    }
  }

  findArticle(){
    let id=localStorage.getItem("idUser");

    this.service.getById(Number(id)).subscribe(
      user => {
        this.idViaje = user.id,
          this.updateForm.setValue({
            nombre: user.nombre,
            rol: user.rol,
            activo: user.activo,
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
