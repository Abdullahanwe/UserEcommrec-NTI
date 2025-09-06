
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { IProduct } from '../../../core/services/product/product.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-category-product',
  imports: [CommonModule],
  templateUrl: './category-product.html',
  styleUrl: './category-product.css'
})
export class CategoryProduct implements OnInit {
products: any[] = [];
  categoryName: string = '';

  constructor(private route: ActivatedRoute, private http: HttpClient,
       private _cartService: CartService,
        private _toastrService:ToastrService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.categoryName = params.get('name') || '';
      if (this.categoryName) {
        this.getProductsByCategory(this.categoryName);
      }
    });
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

  getProductsByCategory(name: string) {
    this.http.get(`http://localhost:3000/category/categories/${name}`).subscribe({
      next: (res: any) => {
        this.products = res.data.products;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
