import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validator, Validators} from "@angular/forms";
import {AuthService} from "../../services/auth.service";
import {Router} from "@angular/router";
import {MessageService} from "primeng/api";
import {ErrorMessagesService} from "../../../shared/services/error-messages/error-messages.service";

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  signInForm: FormGroup;
  isLoading: boolean = false;

  constructor(private builder: FormBuilder, private authService: AuthService,
              private router: Router, private errorMessageService: ErrorMessagesService) {
    this.signInForm = this.builder.group({
      usuario: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  get email() {
    return this.signInForm.controls['email'];
  }

  get password() {
    return this.signInForm.controls['password'];
  }

  signIn() {
    this.startLoading();
    this.authService.signIn(this.signInForm.value).subscribe(response => {
        this.authService.setToken(response.token);
        this.authService.setCurrentUser(response.usuario);
        this.authService.setCurrentRol(response.rol);
        this.authService.setAtiveValue(response.activo);
        this.signInForm.reset();
        this.stopLoading();
        this.router.navigate(['viajes']).then();
      },
      (response) => {
        this.errorMessageService.showError(response.message);
        this.stopLoading();
      });
  }

  cancelSignIn() {
    console.log('Canceled');
  }

  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }
}
