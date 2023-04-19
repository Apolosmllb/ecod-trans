import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/services/services/resource.service";
import {EmpresasPlacas} from "../model/empresas-placas";
import {catchError, Observable, retry} from "rxjs";
import {EmpresaPlacasExcel} from "../model/empresa-placas-excel";
import {ArrayData} from "../model/arrayData";

@Injectable({
  providedIn: 'root'
})
export class EmpresasPlacasService extends ResourceService<EmpresasPlacas>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/empresa-placas';
  }
  importData(item: ArrayData): Observable<ArrayData> {
    return this.http.post<ArrayData>(
      `${this.basePath}/importar`,
      JSON.stringify(item),
      this.httpOptions)
      .pipe(retry(2),
        catchError(this.handleError));
  }
  deleteAll(): Observable<EmpresasPlacas> {
    return this.http.delete<EmpresasPlacas>(`${this.basePath}`, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }
}
