import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:3000/user';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}`, { headers: this.getAuthHeaders() });
  }


  updateProfile(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-profile`, data, { headers: this.getAuthHeaders() });
  }


  updatePassword(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-password`, data, { headers: this.getAuthHeaders() });
  }

  refreshToken(): Observable<any> {
    return this.http.get(`${this.apiUrl}/refresh-token`, { headers: this.getAuthHeaders() });
  }
}
