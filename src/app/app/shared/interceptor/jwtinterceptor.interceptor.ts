import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import {Router} from "@angular/router";
import {AuthService} from "../../security/services/auth.service";

@Injectable()
export class JWTInterceptorInterceptor implements HttpInterceptor {

  constructor(private router: Router,
              private service:AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    let token =  this.service.getToken();

    let req = request;
    console.log(token)
    if(token){
      req = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': '/*'
        },
      });
      console.log('Cloned request:', req);
    }



    return next.handle(req);
  }


}
