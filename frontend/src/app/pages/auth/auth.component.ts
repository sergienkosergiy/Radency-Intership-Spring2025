import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-md mx-auto">
      <div class="card">
        <h1 class="text-2xl font-bold mb-6">{{ isLogin ? 'Вход' : 'Регистрация' }}</h1>
        
        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
          <div>
            <label class="block text-sm font-medium">Email</label>
            <input type="email" formControlName="email" class="input" 
                   [class.border-red-500]="form.controls.email.invalid && form.controls.email.touched">
            <div *ngIf="form.controls.email.invalid && form.controls.email.touched" 
                 class="text-sm text-red-600 mt-1">
              Введите корректный email
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium">Пароль</label>
            <input type="password" formControlName="password" class="input"
                   [class.border-red-500]="form.controls.password.invalid && form.controls.password.touched">
            <div *ngIf="form.controls.password.invalid && form.controls.password.touched" 
                 class="text-sm text-red-600 mt-1">
              Пароль должен быть не менее 6 символов
            </div>
          </div>

          <div *ngIf="!isLogin">
            <label class="block text-sm font-medium">Полное имя</label>
            <input formControlName="fullName" class="input"
                   [class.border-red-500]="form.controls.fullName?.invalid && form.controls.fullName?.touched">
            <div *ngIf="form.controls.fullName?.invalid && form.controls.fullName?.touched" 
                 class="text-sm text-red-600 mt-1">
              Укажите ваше имя
            </div>
          </div>

          <div *ngIf="error" class="text-red-600 text-sm">{{ error }}</div>

          <div class="flex gap-4 items-center">
            <button type="submit" class="btn" [disabled]="form.invalid || loading">
              {{ isLogin ? 'Войти' : 'Зарегистрироваться' }}
            </button>
            <button type="button" class="text-blue-600 hover:underline" (click)="toggleMode()">
              {{ isLogin ? 'Создать аккаунт' : 'Уже есть аккаунт?' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class AuthComponent {
  isLogin = true;
  loading = false;
  error = '';

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    fullName: new FormControl('')
  });

  constructor(private api: ApiService, private router: Router) {
    this.updateValidators();
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.error = '';
    this.updateValidators();
  }

  private updateValidators() {
    const fullName = this.form.get('fullName');
    if (!this.isLogin) {
      fullName?.setValidators([Validators.required]);
    } else {
      fullName?.clearValidators();
    }
    fullName?.updateValueAndValidity();
  }

  submit() {
    if (this.form.invalid || this.loading) return;
    
    this.loading = true;
    this.error = '';

    const { email, password, fullName } = this.form.value;

    // Проверяем обязательные поля
    if (!email || !password) return;

    const request = this.isLogin
      ? this.api.login(email, password)
      : (fullName ? this.api.register(email, password, fullName) : null);

    request.subscribe({
      next: res => {
        localStorage.setItem('token', res.accessToken);
        this.router.navigate(['/']);
      },
      error: err => {
        this.error = err.error?.message || 'Произошла ошибка. Попробуйте позже.';
        this.loading = false;
      }
    });
  }
}