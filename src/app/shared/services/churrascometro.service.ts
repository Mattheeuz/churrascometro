import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Carnes } from '../models/carnes.interface';
import { Bebidas } from '../models/bebidas.interface';

@Injectable({
  providedIn: 'root'
})
export class ChurrascometroService {

  private API_URL = 'http://localhost:3000';

  constructor(private httpClient: HttpClient) {

  }

  getCarnes(): Observable<Carnes[]> {
    return this.httpClient.get<Carnes[]>(`${this.API_URL}/carnes`).pipe(
      catchError(this.handleError)
    );
  }

  getBebidas(): Observable<Bebidas[]> {
    return this.httpClient.get<Bebidas[]>(`${this.API_URL}/bebidas`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<any> {
    console.log('Ocorreu um erro: ', error)
    return throwError(() => error);
  }
}
