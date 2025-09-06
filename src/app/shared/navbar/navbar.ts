import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  standalone: true
})
export class Navbar implements OnInit {
  isLoggedIn = false;
  user: any = null;
  token: string | null = null;
  currentRoute: string = '';
  constructor(private authService: AuthService, private router: Router) {
    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url;
      this.token = localStorage.getItem('token');
    });
  }

  ngOnInit() {
    this.authService.currentUser.subscribe((res) => {
      this.user = res;
      this.isLoggedIn = !!res;
      this.checkLogin();
    });
  }

  get showOrderButton(): boolean {
    return (
      !!this.token &&
      (this.currentRoute.includes('/order') || this.currentRoute.includes('/payment'))
    );
  }
  checkLogin() {
    this.isLoggedIn = !!localStorage.getItem('token'); 
  }

  logout() {
    localStorage.removeItem('token');
    this.isLoggedIn = false;
    this.router.navigate(['/login'])
  }
}
