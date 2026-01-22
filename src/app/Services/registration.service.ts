import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  baseUrl = 'https://localhost:7244';
  constructor(private http: HttpClient) { }


  create(key: string, payload: any): Observable<HttpResponse<any>> {
    //console.log("4*", key, payload);
    return this.http.post<any>(
      `${this.baseUrl}/api/registrations?key=${encodeURIComponent(key)}`,
      payload,
      { observe: 'response' }
    );
  }

  login(password: string): Observable<any> {
    return this.http.post('${this.baseUrl}/api/registrations', { password });
  }
}
