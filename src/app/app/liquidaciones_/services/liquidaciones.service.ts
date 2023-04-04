import { Injectable } from '@angular/core';


import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/resource.service";
import {Liquidacion} from "../model/liquidacion";
import {catchError, Observable, retry} from "rxjs";
import {Tm} from "../model/tm";
import * as url from "url";
import {Empresa} from "../model/empresa";

@Injectable({
  providedIn: 'root'
})
export class LiquidacionesService extends ResourceService<Liquidacion>{

  urlAux = 'http://localhost:3000/api/v1/empresas'

  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/liquidaciones';
  }

  getTmByRuc(ruc: string): Observable<Tm> {
    return this.http.get<Tm>(`${this.urlAux}/${ruc}/total`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }

  getEmpresa(ruc: string): Observable<Empresa> {
    return this.http.get<Empresa>(`${this.urlAux}/${ruc}`);
  }

  getNViajes(ruc:string): Observable<Empresa> {
    return this.http.get<Empresa>(`${this.urlAux}/${ruc}`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
  deleteEmpresaLiquidacion(ruc: string): Observable<Liquidacion> {
    return this.http.delete<Liquidacion>(`${this.urlAux}/${ruc}`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
}
