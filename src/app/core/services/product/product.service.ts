import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ICategory } from '../category/caregory.service';

export interface IProduct {
  _id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  categoryName?: string;
  images?: string;
  rating?: {
    rate: number;
    count: number;
  };
  categoryId?: ICategory;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/product';


  getProducts(): Observable<IProduct[]> {
    return this.http.get<{ data: IProduct[] }>(this.baseUrl).pipe(
      map((res) => res.data)
    );
  }




  getProductById(id: string): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.baseUrl}/${id}`);
  }
  getProductsByCategory(categoryId: string) {
    return this.http.get<any>(`http://localhost:3000/products?categoryId=${categoryId}`);
  }


}
