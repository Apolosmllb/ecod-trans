import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";

import {catchError, Observable, retry} from "rxjs";

import {BaseService} from "../../shared/services/services/base.service";
import {User} from "../model/user";
import {AuthenticationResponse} from "../model/authentication-response";

const TOKEN_KEY = 'token';
const CURRENT_USER_KEY = 'user';
const CURRENT_USER_ROL= 'rol';
const CURRENT_USER_ACTIVE= 'active';
@Injectable({
  providedIn: 'root'
})
export class AuthService extends BaseService {
  // Authentication Service

  constructor(http: HttpClient) {
    super(http);
    this.basePath = 'https://edco-test.azurewebsites.net/api/v1/auth';
  }

  // Sign-Up
  signUp(user: User): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.basePath}/login`, user, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }

  // Sign-In
  signIn(user: User): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.basePath}/login`, user, this.httpOptions)
      .pipe(retry(2), catchError(this.handleError));
  }

  // Get Token
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  // Set Token
  setToken(accessToken: string) {
    localStorage.setItem(TOKEN_KEY, accessToken);
  }

  // Set Current User
  setCurrentUser(currentUser: string) {
    localStorage.setItem(CURRENT_USER_KEY, currentUser);
  }

  // Get Current User

  getCurrentUser() {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) as User : null;
  }

  setCurrentRol(currentRol: string) {
    localStorage.setItem(CURRENT_USER_ROL, currentRol);
  }
  setAtiveValue(active: boolean) {
    localStorage.setItem(CURRENT_USER_ACTIVE, String(active));
  }

  getCurrentRol() {
    return localStorage.getItem(CURRENT_USER_ROL);
  }

  getCurrentUserActivo(): boolean   {
    const isActiveString = localStorage.getItem(CURRENT_USER_ACTIVE);
    return isActiveString ? JSON.parse(isActiveString) : false;
  }


  // Check if signed in
   isSignedIn(): boolean {
    return this.getToken() != null;
  }
  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    // Comprueba si hay un token presente en el almacenamiento local
    return token !== null;
  }



  // Sign Out
  signOut() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(CURRENT_USER_ROL);
    localStorage.removeItem('id');
    localStorage.removeItem('idLiquidacion');
    localStorage.removeItem('idViaje');
    localStorage.removeItem('idUser');
    localStorage.removeItem('active');
  }

}
