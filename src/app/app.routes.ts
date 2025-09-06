import { Routes } from "@angular/router";
import { ProductList } from "./features/products/product-list/product-list";
import { ProductDetails } from "./features/products/product-detail/product-detail";
import { Signup } from "./features/auth/signup/signup";
import { Login } from "./features/auth/login/login";
import { Cart } from "./features/cart/cart/cart";
import { Home } from "./features/home/home/home";
import { Checkout } from "./features/orders/checkout/checkout";
import { Guard, orderGuard } from "./core/services/gard-guard";
import { CategoryList } from "./features/categories/category-list/category-list";
import { CategoryProduct } from "./features/categories/category-product/category-product";
import { Profile } from "./features/profile/profile/profile";
import { TestimonialList } from "./features/testimonials/testimonial-list/testimonial-list";

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'products', component: ProductList },
  { path: 'product-detail/:id', component: ProductDetails},
  { path: 'category-list', component: CategoryList},
  { path: 'category-product/:name', component: CategoryProduct},
  { path: 'cart', component: Cart },
  { path: 'testimonial-list', component: TestimonialList },
  { path: 'checkout',canActivate:[orderGuard], component: Checkout },
  { path: 'profile', component: Profile },
  { path: '**', redirectTo: '' }
];
