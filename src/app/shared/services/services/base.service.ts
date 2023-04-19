
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {catchError, Observable, retry, throwError} from "rxjs";

export class BaseService {
  // x Endpoint
  prod = 'https://edco-wep-app.azurewebsites.net/api/v1';
  local = 'http://localhost:3000/api/v1';
  basePath= this.prod;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };
  constructor(protected http: HttpClient) { }
  // API Error Handling
  handleError(error: HttpErrorResponse) {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      // Default Error Handling
      console.log(`An error occurred: ${error.error}`);
      errorMessage = error.error.message;
    } else {
      // Unsuccessful Response Error Code returned from Backend
      console.error(`Backend returned code ${error.status}, body was: ${error.error}`);
      errorMessage = error.error.message || `Error ${error.status}: ${error.statusText}`;
    }
    // Return observable with Error Message to Client
    return throwError(() => new Error(errorMessage));
  }
}
