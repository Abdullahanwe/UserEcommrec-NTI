// src/app/core/services/testimonial.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ITestimonial {
  _id?: string;
  name: string;
  role: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private apiUrl = 'http://localhost:3000/testimonial';

  constructor(private http: HttpClient) { }

  getAll(): Observable<{ message: string; data: ITestimonial[] }> {
    return this.http.get<{ message: string; data: ITestimonial[] }>(`${this.apiUrl}`);
  }


  create(testimonial: ITestimonial): Observable<any> {
    return this.http.post(this.apiUrl, testimonial);
  }

  update(id: string, updated: Partial<ITestimonial>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, updated);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
