import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginResponse { token: string; expiresIn: number; }
const TOKEN_KEY = 'elenvar-admin-token';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;
  private readonly token = signal(this.readToken());

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, { username, password }).pipe(
      tap((response) => {
        this.token.set(response.token);
        try { sessionStorage.setItem(TOKEN_KEY, response.token); } catch { /* La sesión sigue disponible en memoria. */ }
      }),
    );
  }

  getToken(): string | null { return this.token(); }
  isAuthenticated(): boolean { return Boolean(this.token()); }

  logout(): void {
    this.token.set(null);
    try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* No hay token persistido que limpiar. */ }
  }

  private readToken(): string | null {
    try { return typeof sessionStorage === 'undefined' ? null : sessionStorage.getItem(TOKEN_KEY); }
    catch { return null; }
  }
}
