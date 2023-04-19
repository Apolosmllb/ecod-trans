import { Component } from '@angular/core';
import {MenuItem, PrimeIcons} from "primeng/api";
import {AuthService} from "../../../security/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class ErrorComponent {
  user = localStorage.getItem('user');
  items!: MenuItem[];

  constructor(
    private router:Router,
    private service:AuthService) {
  }

  ngOnInit() {
    this.items = [
      {
        label: 'Delete',
        icon: 'pi pi-fw pi-sign-out',
        command: () =>this.cerrarSesion()
      }
    ];
  }

  cerrarSesion(){
    this.service.signOut();
    this.router.navigate(["sign-in"]);
  }




}
