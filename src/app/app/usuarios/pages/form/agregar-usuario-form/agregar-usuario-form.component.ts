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


  rolUser: any[] = [
    {label: 'Guiero', value: 'guiero'},
    {label: 'Admin', value: 'admin'},
  ];

  constructor(private formBuilder: FormBuilder,
              private service:AdminService,
              private router: Router)
  {
    this.addForm = this.formBuilder.group({
      nombre: ['',Validators.required],
      usuario: ['',Validators.required],
      rol: ['guiero',Validators.required],
      password: ['',Validators.required],

    })
  }

  addArticle () {
    this.loading = true;
    const updateUser: CreateUser = {
      nombre: this.addForm.value.nombre,
      usuario: this.addForm.value.usuario,
      rol: this.addForm.getRawValue().rol,
      password: this.addForm.value.password,
    }

    this.service.create(updateUser).subscribe(data => {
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
