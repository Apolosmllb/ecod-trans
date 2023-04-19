import {Component} from '@angular/core';
import {Liquidacion} from "../../../liquidaciones_/model/liquidacion";
import {EmpresasPlacas} from "../../../empresas-placas/model/empresas-placas";
import {EmpresasPlacasService} from "../../../empresas-placas/services/empresas-placas.service";
import {Router} from "@angular/router";
import * as XLSX from "xlsx";
import {UpdateUser} from "../../model/update-user";
import {AdminService} from "../../services/admin.service";

@Component({
  selector: 'app-user-admin',
  templateUrl: './user-admin.component.html',
  styleUrls: ['./user-admin.component.css']
})
export class UserAdminComponent {
  isLoading: boolean = false;
  result: any = {};
  liquidacionData: Liquidacion;
  dataSource: UpdateUser[] = [];


  constructor(private service: AdminService,
              private router: Router
  ) {
    this.liquidacionData = {} as Liquidacion;
  }
  ngOnInit(): void {
    this.getAllLiquidaciones();
  }
  getAllLiquidaciones() {
    this.startLoading();
    this.service.getAll().subscribe((response: any) => {
      this.dataSource = response;
      this.stopLoading();
    }, (error) => {
      this.stopLoading();
    });
  }

  Editar(liquidacion: Liquidacion): void {
    localStorage.setItem("idUser", liquidacion.id.toString());
    this.router.navigate(["editar-usuario"]);
  }

  Eliminar(id: number) {
    this.service.delete(id).subscribe(data => {
        this.getAllLiquidaciones();
      },
      (error) => {

      },
    )
  }

  getSeverity(user: UpdateUser) {
    const value: string = user.activo ? '1' : '0';

    switch (value) {
      case '1':
        return 'success';
      case '0':
        return 'warning';
      default:
        return '';
    }
  }

  getActiveStatus(status: number): string {
    return status === 1 ? 'Activo' : 'Inactivo';
  }


  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }


}
