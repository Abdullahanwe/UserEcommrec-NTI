import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IProduct, ProductService } from '../../../core/services/product/product.service';
import { CartService, ICart } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html'
})
export class ProductDetails implements OnInit {
  product: IProduct | null = null;
  relatedProducts: IProduct[] = [];
  cart: ICart = { items: [], totalPrice: 0, totalItems: 0 };
  sessionId: string = '';
    isLoading: boolean = true;
  private apiUrl = 'http://localhost:3000/product';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private _cartService: CartService,
    private _toastrService:ToastrService
  ) { }

  ngOnInit(): void {
    this.loadSessionId();
    this.loadProduct()
  }



  addCart(id: string): void {
    this._cartService.addToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        this._toastrService.success(res.message)
      },
      error: (err) => {
        console.log(err);

      }
    })
  }

  loadProduct(): void {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('id');
      if (productId) {
        this.isLoading = true;
        this.http.get<{data: IProduct}>(`${this.apiUrl}/${productId}`).subscribe({
          next: (res) => {
            console.log(res);

            this.product = res.data;
            this.isLoading = false;


            if (this.product && (this.product as any).categoryId.name) {
              this.loadRelatedProducts((this.product as any).categoryId.name, this.product._id);
            }
          },
          error: (err) => {
            console.error('Error fetching product', err);
            this.isLoading = false;
          }
        });
      }
    });
  }


  loadSessionId(): void {
    let sessionId = localStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = this.generateSessionId();
      localStorage.setItem('sessionId', sessionId);
    }
    this.sessionId = sessionId;
    console.log(sessionId);

  }


  generateSessionId(): string {
    return 'session_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }




  loadCartFromLocalStorage(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
  }

  loadRelatedProducts(categoryName: string, currentProductId: string): void {
    this.http.get(this.apiUrl).subscribe({
      next: (res: any) => {
        this.relatedProducts = res.data.filter(
          (p: IProduct) => p._id !== currentProductId && p.categoryId?.name === categoryName
        );
      },
      error: (err) => console.error('Error fetching related products', err)
    });
  }




  getFullImageUrl(images: string): string {
    if (!images) return 'assets/no-image.png';

    if (images.startsWith('http')) {
      return images;
    }

    if (images.startsWith('/uploads/products-Image/')) {
      return `http://localhost:3000${images}`;
    }

    return `http://localhost:3000/uploads/products-Image/${images}`;
  }
}

