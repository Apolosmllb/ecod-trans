import {Component, OnInit, ViewChild} from '@angular/core';
import {Router} from "@angular/router";
import {map, Observable, startWith} from "rxjs";
import {AuthService} from "./app/security/services/auth.service";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  {
  title ='EdcoTrans'
  // Toolbar Options
  open: boolean = true;


  constructor(private router: Router, private authService: AuthService) {

  }

  getCurrentUserName() {
    let currentUser = this.authService.getCurrentUser();
    return currentUser ? currentUser.usuario : null;
  }

  signOut() {
    this.authService.signOut();
    console.log('signed out');
  }
}
