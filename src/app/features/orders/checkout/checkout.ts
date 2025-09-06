import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CartService, ICartItem } from '../../../core/services/cart/cart.service';
import { CommonModule } from '@angular/common';
import { IOrder, OrderService } from '../../../core/services/order/oreder.service';


@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class Checkout implements OnInit {
  orders: IOrder[] = [];

  constructor(private _orderService: OrderService) { }

  ngOnInit(): void {
    const token = localStorage.getItem('token');

    if (token) {
      try {
     
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload.userId || payload._id;

        this._orderService.getOrders(userId).subscribe({
          next: (res) => {
            this.orders = res
            console.log('Orders:', this.orders);
          },
          error: (err) => console.error('❌ Error fetching orders:', err)
        });
      } catch (error) {
        console.error('Invalid token:', error);
      }
    } else {
      console.warn('⚠️ No token found in localStorage');
    }

  }


}
