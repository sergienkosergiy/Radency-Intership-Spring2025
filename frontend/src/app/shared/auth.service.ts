import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ApiService } from './api.service';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'auth';
  private refreshing = false;
  
  // Состояние авторизации
  private state = signal<AuthState>({
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false
  });

  constructor(
    private api: ApiService,
    private router: Router
  ) {
    this.loadFromStorage();
  }

  get isAuthenticated() {
    return this.state().isAuthenticated;
  }

  get accessToken() {
    return this.state().accessToken;
  }

  login(email: string, password: string) {
    return this.api.login(email, password).pipe(
      tap(tokens => this.updateState(tokens)),
      catchError(error => {
        console.error('Login failed:', error);
        return throwError(() => error);
      })
    );
  }

  register(email: string, password: string, fullName: string) {
    return this.api.register(email, password, fullName).pipe(
      tap(tokens => this.updateState(tokens)),
      catchError(error => {
        console.error('Registration failed:', error);
        return throwError(() => error);
      })
    );
  }

  logout() {
    this.state.set({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false
    });
    localStorage.removeItem(this.storageKey);
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<{ accessToken: string; refreshToken: string }> {
    if (!this.state().refreshToken) {
      return throwError(() => new Error('No refresh token'));
    }

    if (this.refreshing) {
      return throwError(() => new Error('Refresh already in progress'));
    }

    this.refreshing = true;

    return this.api.refreshToken(this.state().refreshToken).pipe(
      tap(tokens => {
        this.updateState(tokens);
        this.refreshing = false;
      }),
      catchError(error => {
        this.refreshing = false;
        this.logout();
        return throwError(() => error);
      })
    );
  }

  private updateState(tokens: { accessToken: string; refreshToken: string }) {
    this.state.set({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      isAuthenticated: true
    });
    this.saveToStorage();
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        const tokens = JSON.parse(stored);
        this.updateState(tokens);
      } catch (e) {
        console.error('Failed to parse stored auth data');
        localStorage.removeItem(this.storageKey);
      }
    }
  }

  private saveToStorage() {
    const { accessToken, refreshToken } = this.state();
    if (accessToken && refreshToken) {
      localStorage.setItem(this.storageKey, 
        JSON.stringify({ accessToken, refreshToken }));
    }
  }
}