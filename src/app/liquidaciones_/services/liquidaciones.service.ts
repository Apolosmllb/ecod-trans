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

  getAllByPagination(limit?: number, offset?: number): Observable<LiquidacionPaginacion> {
    return this.http.get<LiquidacionPaginacion>(
      `${this.basePath}/?limit=${limit}&offset=${offset}`,
      this.httpOptions)
      .pipe(retry(1),
        catchError(this.handleError));
  }
}
