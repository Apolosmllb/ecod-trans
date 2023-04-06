import { Component } from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})

export class NavComponent {
  isNavbarOpen = false;

  options = [
    { path: '/viajes', title: 'Viajes'},
    { path: '/liquidaciones', title: 'Liquidaciones'},
    { path: '/empresas-placas', title: 'rel-uni-tolva'},
  ];
  constructor(private router: Router) {
  }

  toggleNavbar() {
    this.isNavbarOpen = !this.isNavbarOpen;
  }
}
