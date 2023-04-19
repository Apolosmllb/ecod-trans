import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ResourceService} from "../../shared/services/services/resource.service";
import {User} from "../../security/model/user";

@Injectable({
  providedIn: 'root'
})
export class AdminService extends ResourceService<User>{
  constructor(http: HttpClient) {
    super(http);
    this.basePath += '/users';
  }
}
