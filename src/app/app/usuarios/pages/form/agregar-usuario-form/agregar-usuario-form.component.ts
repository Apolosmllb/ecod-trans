import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AdminService} from "../../../services/admin.service";
import {CreateUser} from "../../../model/create-user";

@Component({
  selector: 'app-agregar-usuario-form',
  templateUrl: './agregar-usuario-form.component.html',
  styleUrls: ['./agregar-usuario-form.component.css']
})
export class AgregarUsuarioFormComponent {
  loading:boolean = false;
  addForm!:FormGroup;
  errorMessage: string = 'imposible';

  constructor(private formBuilder: FormBuilder,
              private service:AdminService,
              private router: Router)
  {
    this.addForm = this.formBuilder.group({
      nombre: ['',Validators.required],
      usuario: ['',Validators.required],
      rol: [''],
      password: ['',Validators.required],

    })
  }

  addArticle () {
    this.loading = true;
    const updateUser: CreateUser = {
      nombre: this.addForm.value.nombre,
      usuario: this.addForm.value.usuario,
      rol: this.addForm.value.rol,
      password: this.addForm.value.password,
    }

    console.log(updateUser);
    this.service.create(updateUser).subscribe(data => {
        console.log(updateUser)
        this.router.navigate(['/admin-users']);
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
