import { Component } from '@angular/core';
import {Router} from "@angular/router";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isNavbarOpen = false;
  title = 'edco-trans';
  options = [
    { path: '/viajes', title: 'Viajes'},
    { path: '/liquidaciones', title: 'Liquidaciones'},
    { path: '/empresas-placas', title: 'empresas-placas'},
  ];
  constructor(private router: Router) {
  }

  toggleNavbar() {
    this.isNavbarOpen = !this.isNavbarOpen;
  }
}
