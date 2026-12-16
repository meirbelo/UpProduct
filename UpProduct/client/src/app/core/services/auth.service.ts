import { Injectable, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { ApiService } from './api.service';
import { LoginRequest, RegisterRequest } from '../models/auth.model';
import { API_ENDPOINTS } from '../constants/api-endpoints';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'TESTER' | 'BRAND';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiService = inject(ApiService);

  private currentUser = signal<AuthUser | null>(this.getStoredUser());

  readonly user = this.currentUser.asReadonly();

  register(userData: RegisterRequest) {
    return this.apiService.post(
      API_ENDPOINTS.AUTH.REGISTER,
      userData
    );
  }

  login(userData: LoginRequest) {
    return this.apiService.post(
      API_ENDPOINTS.AUTH.LOGIN,
      userData
    ).pipe(
      tap((response: any) => {
        const token = response.data?.token;
        const user = response.data?.user;

        if (!token || !user) {
          throw new Error('Token ou utilisateur absent');
        }

        const authUser: AuthUser = {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(authUser));

        this.currentUser.set(authUser);
      })
    );
  }

  private getStoredUser(): AuthUser | null {
    if (!this.getToken()) {
      return null;
    }

    const user = localStorage.getItem('user');

    try {
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.currentUser.set(null);
  }

  getTest() {
    return this.apiService.get(API_ENDPOINTS.AUTH.TEST);
  }
}