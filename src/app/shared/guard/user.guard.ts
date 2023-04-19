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
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const isAuthenticated = this.authService.getToken();
    const userRole = this.authService.getCurrentRol();
    const allowedRoles = route.data['allowedRoles'] as string[];
    const requiresAuth = route.data['requiresAuth'];
    const isUserActive = this.authService.getCurrentUserActivo();

    if (requiresAuth === false) {
      if (isAuthenticated) {
        this.router.navigate(['viajes']);
        return false;
      } else {
        return true;
      }
    } else {
      if (isAuthenticated && isUserActive) {
        // Verificar si el rol del usuario está permitido para la ruta actual
        if (allowedRoles && userRole && allowedRoles.includes(userRole)) {
          return true;
        } else {
          // Redirigir al usuario a una página de error o alguna otra página si no tiene permiso para acceder a la ruta
          this.router.navigate(['/viajes']);
          return false;
        }
      } else if (isAuthenticated && !isUserActive) {
        // Redirigir al usuario a la página específica si su estado es inactivo (activo = 0)
        this.router.navigate(['/error']);
        return false;
      } else {
        this.router.navigate(['sign-in']);
        return false;
      }
    }
  }


}
