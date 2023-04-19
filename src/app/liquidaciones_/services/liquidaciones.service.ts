import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/services/services/resource.service";
import {Liquidacion} from "../model/liquidacion";
import {catchError, Observable, retry} from "rxjs";
import {Tm} from "../model/tm";
import {Empresa} from "../model/empresa";

@Injectable({
  providedIn: 'root'
})
export class LiquidacionesService extends ResourceService<Liquidacion>{
  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/liquidaciones';
  }
}
