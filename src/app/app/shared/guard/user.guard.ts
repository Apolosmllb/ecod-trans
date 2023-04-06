import { Injectable } from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import { Observable } from 'rxjs';
import {AuthService} from "../../security/services/auth.service";

@Injectable({
  providedIn: 'root'
})
export class UserGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean|UrlTree> | Promise<boolean| UrlTree> |boolean | UrlTree {
    const isAuthenticated = this.authService.getToken();
    const requiresAuth = route.data['requiresAuth'];
    if (requiresAuth === false) {
      if (isAuthenticated) {
        // Si el usuario está autenticado, redirige a la página de viajes.
        this.router.navigate(['viajes']);
        return false;
      } else {
        return true;
      }
    } else {
      if (isAuthenticated) {
        return true;
      } else {
        // Si el usuario no está autenticado, redirige a la página de inicio de sesión.
        this.router.navigate(['sign-in']);
        return false;
      }
    }



  }



}
