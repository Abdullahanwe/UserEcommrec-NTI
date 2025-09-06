import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService, ICartItem, ICart } from '../../../core/services/cart/cart.service';
import { IProduct } from '../../../core/services/product/product.service';
import { ToastrService } from 'ngx-toastr';
import { OrderService } from '../../../core/services/order/oreder.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart implements OnInit {
  items: ICartItem[] = [];
  constructor(private _cartService: CartService,
    private _ToastrService: ToastrService,
    private _orderService: OrderService,
    private _router: Router
  ) { }
  errorMessage: string | null = null;
  errorProductId: string | null = null;
  cartDetails: any = {};

  ngOnInit(): void {
    this._cartService.getCart().subscribe({
      next: (res) => {
        this.cartDetails = res.data
        this.items = res.data
        console.log(res.data);

      },
      error: (err) => {
        console.log(err);
      }
    })
  }
  onPayment(items: ICartItem[]) {
    const sessionId = localStorage.getItem('sessionId')|| '';
    this._orderService.createOrder({ items, sessionId }).subscribe({
      next: (order) => {
        console.log('✅ Order created:', order);


        if (order._id) {
          localStorage.setItem('lastOrderId', order._id);
        }

        this._ToastrService.success('Order created successfully!');
        localStorage.removeItem('sessionId')
        this._router.navigate(['/order']); 
      },
      error: (err) => {
        console.error('❌ Error creating order:', err);
        this._ToastrService.error('Failed to create order');
      }
    });
  }

  removeFromCart(id: string): void {
    this._cartService.removeFromCart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails = res.data
      },
      error: (err) => {
        console.log(err);

      }
    })
  }


  updateCartItem(id: string, quantity: number): void {
    this._cartService.updateCartItem(id, quantity).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails = res.data;
      },
      error: (err) => {
        console.log(err);
        this._ToastrService.warning(err.error.message)
      }
    })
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
