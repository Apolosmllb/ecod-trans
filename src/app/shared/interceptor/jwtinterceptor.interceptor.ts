import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../security/services/auth.service';
import { catchError, tap } from 'rxjs/operators';

@Injectable()
export class JWTInterceptorInterceptor implements HttpInterceptor {
  constructor(private router: Router, private service: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let token = this.service.getToken();
    let req = request;
    if (token) {
      req = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: '/*',
        },
      });
    }

    return next.handle(req).pipe(
      tap((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          // Do something with the response if needed
        }
      }),
      catchError((error) => {
        if (error.status === 401) {
          this.service.signOut();
          this.router.navigate(['sign-in']);
        }
        return throwError(error);
      })
    );
  }
}
