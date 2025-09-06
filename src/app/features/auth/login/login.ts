import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html'
})

export class Login {
  constructor(private _AuthService: AuthService, private _ToastrService: ToastrService, private _router: Router) { }
  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)]),
  });

  isLoading = false;

  handelForm(): void {

    if (this.loginForm.valid) {
      this.isLoading = true;
      this._AuthService.login(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this._ToastrService.success(res.message);
          if (res.message === 'Done') {
            localStorage.setItem('token', res.data.access_token)
            localStorage.setItem('refresh-token', res.data.refresh_token)
            this.isLoading = false;
            this._AuthService.saveUserData();

            this._router.navigate(['/cart']);
          }
        },
        error: (err) => {
          this.isLoading = false;
          this._ToastrService.warning(err.error.message || err.error.err_message)
          console.log(err);
        }
      })
    }
  }
}
