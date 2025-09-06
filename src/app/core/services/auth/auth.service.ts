import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:3000/auth';

  private currentUserSource = new BehaviorSubject<any>(null);
  currentUser = this.currentUserSource.asObservable();

  constructor(private _http: HttpClient) {
    this.loadUser();
  }

userData:any;

  saveUserData() {

    if (localStorage.getItem('token') != null) {
      let encodeToken:any = localStorage.getItem('token');
      let decodeToken = jwtDecode(encodeToken)
      this.userData = decodeToken;
      localStorage.setItem('user',this.userData._id)
      console.log(decodeToken);

    }

  }



  // Register
  register(data: object): Observable<any> {
    return this._http.post(`${this.baseUrl}/signup`, data);
  }

  login(data: { email: string; password: string }): Observable<any> {
    return this._http.post<any>(`${this.baseUrl}/login`, data, {
      headers: { 'Content-Type': 'application/json' }
    }).pipe(
      tap((userData: any) => {
        console.log("userData",userData._id);

        localStorage.setItem('token', userData.access_token);
        this.currentUserSource.next(userData.user);
      })
    );
  }


  loadUser() {
    const user = localStorage.getItem('user');


    if (user && user !== 'undefined') {
      try {
        this.currentUserSource.next(JSON.parse(user));
      } catch (e) {
        console.error("Error parsing user from localStorage", e);
        localStorage.removeItem('user'); 
      }
    } else {
      this.currentUserSource.next(null);
    }
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSource.next(null);
  }


  // Confirm email
  confirmEmail(data: { email: string, otp: string }): Observable<any> {
    return this._http.patch(`${this.baseUrl}/confirm-email`, data);
  }

  // Forgot password
  sendForgotPassword(data: { email: string }): Observable<any> {
    return this._http.patch(`${this.baseUrl}/send-forgot-password`, data);
  }

  verifyForgotPassword(data: { email: string, otp: string }): Observable<any> {
    return this._http.patch(`${this.baseUrl}/verify-forgot-password`, data);
  }

  resetForgotPassword(data: { email: string, otp: string, newPassword: string }): Observable<any> {
    return this._http.patch(`${this.baseUrl}/reset-forgot-password`, data);
  }
}
