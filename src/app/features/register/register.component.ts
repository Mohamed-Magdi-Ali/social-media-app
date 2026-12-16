import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, AbstractControlDirective, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { AuthService } from '../../core/auth/services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  private readonly authService = inject(AuthService)
  errMsg: string = ''
  loading: boolean = false
  router = inject(Router)
  registerForm!: FormGroup
  registerSub: Subscription = new Subscription()

  ngOnInit(): void {
    this.registerFormInit()
  }

  registerFormInit(): void {
    this.registerForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      username: new FormControl('',),
      email: new FormControl('', [Validators.required, Validators.email]),
      gender: new FormControl('', [Validators.required]),
      dateOfBirth: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
      rePassword: new FormControl('', [Validators.required]),
    }, { updateOn: 'submit', validators: this.confirmPassword })
  }

  confirmPassword(abstractControl: AbstractControl) {
    const password = abstractControl.get('password')?.value;
    const rePassword = abstractControl.get('rePassword')?.value;

    if (password != rePassword) {
      abstractControl.get('rePassword')?.setErrors({ missMatch: true })
      return { missMatch: true }
    } else {
      return null
    }
  }

  submitForm(): void {
    
    if (this.registerForm.valid) {
      this.loading = true
      this.registerForm.reset()
      this.registerSub.unsubscribe()
      this.authService.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            setTimeout(() => {
              this.router.navigate(['/login'])
            }, 1000)
          }
        },
        error: (err) => {
          this.errMsg = err.error.message;
          this.loading = false
        },
        complete: () => {
          this.loading = false
        }
      })
    }
    else {
      this.registerForm.markAllAsTouched()
      this.loading = false
    }
  }

  showPassword(element:HTMLInputElement){
    if(element.type=== 'password'){
      element.type = 'text'
    }else{
      element.type = 'password'
    }
  }
  showRePassword(element:HTMLInputElement){
    if(element.type=== 'password'){
      element.type = 'text'
    }else{
      element.type = 'password'
    }
  }
}
