import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User, LoginDto, RegisterDto } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8090';
  currentUser = signal<User | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    const saved = localStorage.getItem('currentUser');
    if (saved) this.currentUser.set(JSON.parse(saved));
  }

  register(data: RegisterDto) {
    return this.http.post<any>(`${this.apiUrl}/users/register`, data);
  }

  login(data: LoginDto) {
    return this.http.post<any>(`${this.apiUrl}/users/login`, data);
  }

  logout() {
    this.http.post<any>(`${this.apiUrl}/users/logout`, {}).subscribe({
      next: () => {
        this.currentUser.set(null);
        localStorage.removeItem('currentUser');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.currentUser.set(null);
        localStorage.removeItem('currentUser');
        this.router.navigate(['/login']);
      },
    });
  }

  setUser(user: User) {
    this.currentUser.set(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }
}
