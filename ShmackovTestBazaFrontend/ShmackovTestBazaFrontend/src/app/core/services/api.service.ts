import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout, retry } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl: string;
  private readonly defaultTimeout = 30000; // 30 секунд
  private readonly defaultRetryCount = 1;

  constructor(private http: HttpClient) {
    this.baseUrl = environment.apiUrl;
    console.log('🌐 API Base URL:', this.baseUrl);
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Произошла неизвестная ошибка';
    
    if (error.error instanceof ErrorEvent) {
      // Клиентская ошибка
      errorMessage = `Ошибка клиента: ${error.error.message}`;
    } else {
      // Серверная ошибка
      errorMessage = `Ошибка сервера: ${error.status} - ${error.message}`;
    }
    
    console.error('❌ API Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }

  get<T>(endpoint: string, params?: HttpParams): Observable<T> {
    const url = this.buildUrl(endpoint);
    const options = {
      headers: this.getHeaders(),
      params: params
    };

    console.log(`📡 GET ${url}`);

    return this.http.get<T>(url, options).pipe(
      timeout(this.defaultTimeout),
      retry(this.defaultRetryCount),
      catchError(this.handleError)
    );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    console.log(`📡 POST ${url}`, body);
    
    return this.http.post<T>(url, body, { headers: this.getHeaders() }).pipe(
      timeout(this.defaultTimeout),
      catchError(this.handleError)
    );
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    console.log(`📡 PUT ${url}`, body);
    
    return this.http.put<T>(url, body, { headers: this.getHeaders() }).pipe(
      timeout(this.defaultTimeout),
      catchError(this.handleError)
    );
  }

  delete<T>(endpoint: string): Observable<T> {
    const url = this.buildUrl(endpoint);
    console.log(`📡 DELETE ${url}`);
    
    return this.http.delete<T>(url, { headers: this.getHeaders() }).pipe(
      timeout(this.defaultTimeout),
      catchError(this.handleError)
    );
  }

  private buildUrl(endpoint: string): string {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    return `${this.baseUrl}/${cleanEndpoint}`;
  }
}