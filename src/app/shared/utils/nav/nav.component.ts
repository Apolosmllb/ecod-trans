import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {MenuItem} from "primeng/api";
import {AuthService} from "../../../security/services/auth.service";

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})

export class NavComponent implements OnInit{
  isNavbarOpen = false;
  items!: MenuItem[]
  visibleSidebar: boolean = false;

  options = [
    { path: '/viajes', title: 'Viajes'},
    { path: '/liquidaciones', title: 'Liquidaciones'},
    { path: '/empresas-placas', title: 'rel-uni-tolva'},
    { path: '/admin-users', title: 'Usuarios'},
  ];
  constructor(private router: Router, private service:AuthService) {
  }

  toggleNavbar() {
    this.isNavbarOpen = !this.isNavbarOpen;
  }
  ngOnInit() {
    this.items = [
      {
        label: 'Viajes',
        icon: 'pi pi-fw pi-truck',
        routerLink: ['/viajes']

      },
      {
        label: 'Liquidaciones',
        icon: 'pi pi-fw pi-dollar',
        routerLink: ['/liquidaciones'],

      },
      {
        label: 'Rel-Uni-Tolva',
        icon: 'pi pi-fw pi-file',
        routerLink: ['/empresas-placas'],

      },
      {
        label: 'Usarios',
        icon: 'pi pi-fw pi-user',
        routerLink: ['/admin-users'],

      },
      {
        label: 'Quit',
        icon: 'pi pi-fw pi-sign-out',
        command: () => this.cerrarSesion()
      }

    ];
  }

  cerrarSesion(){
    this.service.signOut();
    this.router.navigate(["sign-in"]);
  }

}
