import { Injectable } from '@angular/core';
import {ResourceService} from "../../shared/services/services/resource.service";
import {Empresa} from "../model/empresa";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable, retry} from "rxjs";
import {Liquidacion} from "../model/liquidacion";
import {Tm} from "../model/tm";

@Injectable({
  providedIn: 'root'
})
export class EmpresasService extends ResourceService<Empresa>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/empresas'

  }
  getTmByRuc(ruc: number): Observable<Tm> {
    return this.http.get<Tm>(`${this.basePath}/${ruc}/total`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
  deleteEmpresaLiquidacion(id: number): Observable<Liquidacion> {
    return this.http.delete<Liquidacion>(`${this.basePath}/${id}`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
}
