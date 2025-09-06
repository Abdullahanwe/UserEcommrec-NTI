import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface ICartItem {
  product: {
    _id: string;
    title: string;
    description: string;
    price: number;
    images: string;
  } | null;
  quantity: number;
  price: number;
}

export interface ICart {
  items: ICartItem[];
  totalItems: number;
  totalPrice: number;
  sessionId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:3000/cart';


  private cartSubject = new BehaviorSubject<ICart>({ items: [], totalItems: 0, totalPrice: 0 });
  constructor(private _http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token')?.trim();

    let headers: any = {};

    if (token) {
      headers['token'] = token;
    }

    return new HttpHeaders(headers);
  }

 addToCart(productId: string): Observable<any> {
  const userId = localStorage.getItem('userId');
  let body: any = { productId };

  if (userId) {
    body.userId = userId;
    return this._http.post(`${this.baseUrl}`, body).pipe(
      tap((cart: any) => {
        if (cart.data) {
          this.cartSubject.next(cart.data);
        }
      })
    );
  } else {
  
    let sessionId = localStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem('sessionId', sessionId);
    }
    body.sessionId = sessionId;

    return this._http.post(`${this.baseUrl}`, body).pipe(
      tap((cart: any) => {
        if (cart.data) {
          this.cartSubject.next(cart.data);
        }
      })
    );
  }
}


  getCart(): Observable<any> {
    const sessionId = localStorage.getItem('sessionId');
    const token = localStorage.getItem('token');
    if (sessionId) {
      return this._http.get(`${this.baseUrl}?sessionId=${sessionId}`);
    } else if (token) {
      return this._http.get(`${this.baseUrl}`, { headers: this.getHeaders() })
    }
    return new Observable((err) => {
      console.log(err);
    })
  }



  updateCartItem(productId: string, quantity: number): Observable<any> {
    const sessionId = localStorage.getItem('sessionId');
    const token = localStorage.getItem('token');

    const body: any = { productId, quantity };
    if (sessionId && !token) {
      body.sessionId = sessionId;
    }

    if (token) {
      return this._http.patch(`${this.baseUrl}`, body, { headers: this.getHeaders() })
    } else if (sessionId) {
      return this._http.patch(`${this.baseUrl}`, body)
    }
    return new Observable((err) => {
      console.log(err);
    })
  }

  removeFromCart(productId: string): Observable<any> {
    const sessionId = localStorage.getItem('sessionId');
    const token = localStorage.getItem('token');

    const body: any = { productId };
    if (sessionId) {
      body.sessionId = sessionId;
    }

    if (token) {
      return this._http.delete(`${this.baseUrl}/remove`, {
        body,
        headers: this.getHeaders()
      });
    } else if (sessionId) {
      return this._http.delete(`${this.baseUrl}/remove`, { body });
    }

    return new Observable((observer) => {
      observer.error('No sessionId or token found');
    });
  }


  clearCart(): Observable<ICart> {
    return this._http.request<ICart>('delete', `${this.baseUrl}/clear`, {
      headers: this.getHeaders()
    });
  }
}
