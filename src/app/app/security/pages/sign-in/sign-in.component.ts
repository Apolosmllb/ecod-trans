import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validator, Validators} from "@angular/forms";
import {AuthService} from "../../services/auth.service";
import {Router} from "@angular/router";
import {MessageService} from "primeng/api";

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  signInForm: FormGroup;

  constructor(private builder: FormBuilder, private authService: AuthService,
              private router: Router, private messageService: MessageService) {
    this.signInForm = this.builder.group({
      usuario: ['', [ Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  get email() { return this.signInForm.controls['email']; }

  get password() { return this.signInForm.controls['password']; }

  signIn() {
    this.authService.signIn(this.signInForm.value).subscribe(response => {
      this.authService.setToken(response.token);
      this.authService.setCurrentUser(response.usuario);
      this.authService.setCurrentRol(response.rol);
      this.authService.setAtiveValue(response.activo);
      this.signInForm.reset();
      this.router.navigate(['viajes']).then();

    },
      (response) =>{
        console.log(response.message);
        this.showError(response.message);
      });
  }

  showError(errorMessage: string) {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: errorMessage,
    });
  }

  cancelSignIn() {
    console.log('Canceled');
  }

}
