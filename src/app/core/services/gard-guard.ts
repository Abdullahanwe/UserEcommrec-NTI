import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const Guard: CanActivateFn = (route, state) => {
  if (localStorage.getItem('token') != null) {
    return true
  } else {
    return false
  }

};
export const orderGuard: CanActivateFn = (route, state) => {
const router = inject(Router);

  if (localStorage.getItem('token') != null) {
    return true
  } else {
    router.navigate(['/login']);
    return false
  }

};
