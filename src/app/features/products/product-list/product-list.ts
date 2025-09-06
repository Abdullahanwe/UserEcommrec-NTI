import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, IProduct } from '../../../core/services/product/product.service';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  private productService = inject(ProductService);

  constructor(private _cartService: CartService , private _toastrService:ToastrService) { }

  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  searchTerm: string = '';
  sortBy: string = 'title';

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.products = res;

        this.filteredProducts = res;
      },
        error: (err) => {
          console.log(err);

        }

    });
  }

  onSearch() {
    this.filteredProducts = this.products.filter((p) =>
      p.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.sortProducts();
  }

  onSortChange() {
    this.sortProducts();
  }

  sortProducts() {
    if (this.sortBy === 'price') {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'title') {
      this.filteredProducts.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }
  }


  addCart(id: string): void {
    this._cartService.addToCart(id).subscribe({
      next: (res: any) => {
        console.log(res);
        this._toastrService.success(res.message)

      },
      error: (err: any) => {
        console.log(err);

      }
    })
  }
  getFullImageUrl(imagePath: string | undefined): string {
    if (!imagePath) {
      return 'assets/no-image.png'; 
    }
    return `http://localhost:3000${imagePath}`;
  }


}
