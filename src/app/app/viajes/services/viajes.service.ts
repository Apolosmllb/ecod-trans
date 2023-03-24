import { Injectable } from '@angular/core';
import {ResourceService} from "../../shared/resource.service";
import {Viaje} from "../model/viaje";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ViajesService extends ResourceService<Viaje>{


  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/viajes';
  }
}
