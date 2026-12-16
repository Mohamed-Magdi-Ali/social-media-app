import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private readonly authService = inject(AuthService)
  loginForm!: FormGroup
  router = inject(Router)
  errMsg: string = ''
  loading: boolean = false

  ngOnInit(): void {
    this.loginFormInit()
  }

  loginFormInit() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.minLength(3)]),
      password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)])
    })
  }

  formSubmit() {
    if (this.loginForm.valid) {
      this.loading = true
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            //save token and userData to localStorage
            localStorage.setItem('socialToken', res.data.token)
            localStorage.setItem('userData', JSON.stringify(res.data.user))

            //redirect to feed
            setTimeout(() => {
              this.router.navigate(['/feed'])
            }, 1000)
          }
        },
        error: (err) => {
          this.errMsg = err.error.message
          this.loading = false
        },
        complete: () => {
          this.loading = false
        }
      })
    } else {
      this.loginForm.markAllAsTouched()
    }
  }

  showPassword(element: HTMLInputElement) {
    if (element.type === 'password') {
      element.type = 'text'
    } else {
      element.type = 'password'
    }
  }

}

