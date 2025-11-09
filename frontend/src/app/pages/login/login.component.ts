import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 class="text-2xl font-bold mb-6 text-center">{{ isLogin ? 'Войти' : 'Регистрация' }}</h2>
      
      <form (ngSubmit)="onSubmit()" #form="ngForm" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            [(ngModel)]="email"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Пароль</label>
          <input
            type="password"
            name="password"
            [(ngModel)]="password"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
        </div>

        <div *ngIf="!isLogin">
          <label class="block text-sm font-medium text-gray-700">Полное имя</label>
          <input
            type="text"
            name="fullName"
            [(ngModel)]="fullName"
            [required]="!isLogin"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
        </div>

        <div>
          <button
            type="submit"
            [disabled]="form.invalid || loading"
            class="w-full btn"
          >
            {{ loading ? 'Загрузка...' : (isLogin ? 'Войти' : 'Зарегистрироваться') }}
          </button>
        </div>

        <div *ngIf="error" class="text-red-600 text-sm">
          {{error}}
        </div>

        <div class="text-center text-sm">
          <button
            type="button"
            (click)="toggleMode()"
            class="text-blue-600 hover:text-blue-700"
          >
            {{ isLogin ? 'Создать аккаунт' : 'Уже есть аккаунт?' }}
          </button>
        </div>
      </form>
    </div>
  `
})
export class LoginComponent {
  isLogin = true;
  loading = false;
  error = '';

  email = '';
  password = '';
  fullName = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.error = '';
  }

  onSubmit() {
    if (this.loading) return;
    
    this.loading = true;
    this.error = '';

    const request = this.isLogin
      ? this.auth.login(this.email, this.password)
      : this.auth.register(this.email, this.password, this.fullName);

    request.subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Auth error:', err);
        this.error = 'Ошибка авторизации. Пожалуйста, проверьте введенные данные.';
        this.loading = false;
      }
    });
  }
}
