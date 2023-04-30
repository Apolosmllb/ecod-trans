import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/services/services/resource.service";
import {Liquidacion} from "../model/liquidacion";
import {catchError, Observable, retry} from "rxjs";
import {LiquidacionPaginacion} from "../model/liquidacionPaginacion";

@Injectable({
  providedIn: 'root'
})
export class LiquidacionesService extends ResourceService<Liquidacion>{
  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/liquidaciones';
  }



  getByBal(id: number): Observable<any> {
    return this.http.get<any>(`${this.basePath}/${id}/balCliente`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
  getByNeto(id: number): Observable<any> {
    return this.http.get<any>(`${this.basePath}/${id}/pesoNeto`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
}
