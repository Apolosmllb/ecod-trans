import {Injectable} from '@angular/core';
import {ResourceService} from "../../shared/services/services/resource.service";
import {Viaje} from "../model/viaje";
import {HttpClient, HttpParams} from "@angular/common/http";
import {catchError, Observable, retry} from "rxjs";
import {Image} from "../model/image";
import {ViajePagination} from "../model/viajePagination";

@Injectable({
  providedIn: 'root'
})
export class ViajesService extends ResourceService<Viaje> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/viajes';
  }

  getAllByPagination(limit?: number, offset?: number): Observable<ViajePagination> {
    return this.http.get<ViajePagination>(
      `${this.basePath}/?limit=${limit}&offset=${offset}`,
      this.httpOptions)
      .pipe(retry(1),
        catchError(this.handleError));
  }

  uploadImg(img: Image, idViaje: number): Observable<Image> {
    return this.http.post<Image>(
      `${this.basePath}/images/${idViaje}`,
      JSON.stringify(Image),
      this.httpOptions)
      .pipe(retry(2),
        catchError(this.handleError));
  }

}
