import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ArrayData} from "../../empresas-placas/model/arrayData";
import {catchError, Observable, retry} from "rxjs";
import {ResourceService} from "../../shared/services/services/resource.service";
import {UpdateUser} from "../model/update-user";

@Injectable({
  providedIn: 'root'
})
export class AdminService extends ResourceService<UpdateUser>{
  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/users';
  }


}
