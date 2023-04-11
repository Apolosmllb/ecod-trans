import { Injectable } from '@angular/core';
import {ResourceService} from "../../shared/services/services/resource.service";
import {Viaje} from "../model/viaje";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable, retry} from "rxjs";
import {Image} from "../model/image";

@Injectable({
  providedIn: 'root'
})
export class ViajesService extends ResourceService<Viaje>{


  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/viajes';
  }

  uploadImg(img: Image, idViaje: number): Observable<Image> {
    return this.http.post<Image>(
      `https://edco-test.azurewebsites.net/api/v1/viajes/images/${idViaje}`,
      JSON.stringify(Image),
      this.httpOptions)
      .pipe(retry(2),
        catchError(this.handleError));
  }

}
