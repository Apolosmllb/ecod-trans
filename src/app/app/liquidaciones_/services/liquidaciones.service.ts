import { Injectable } from '@angular/core';


import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/resource.service";
import {Liquidacion} from "../model/liquidacion";

@Injectable({
  providedIn: 'root'
})
export class LiquidacionesService extends ResourceService<Liquidacion>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/liquidaciones';
  }
}
