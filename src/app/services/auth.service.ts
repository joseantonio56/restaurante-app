import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';

export interface Rol {
  id: number;
  nombre: string;
}

export interface Usuario {
  id: number;
  username: string;
  roles: Rol[];
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userKey = 'authUser';
  private apiUrl = 'http://localhost:9000/api';

  // BehaviorSubject para emitir cambios de usuario
  private userSubject = new BehaviorSubject<Usuario | null>(this.getUser());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<Usuario> {
    return this.http
      .post<Usuario>(
        `${this.apiUrl}/login`,
        { username, password },
        { withCredentials: true }
      )
      .pipe(
        tap((usuario) => {
          this.saveUser(usuario);
          this.userSubject.next(usuario);  // Emitimos nuevo usuario
        })
      );
  }

  saveUser(usuario: Usuario): void {
    localStorage.setItem(this.userKey, JSON.stringify(usuario));
  }

  getUser(): Usuario | null {
    const userStr = localStorage.getItem(this.userKey);
    return userStr ? JSON.parse(userStr) : null;
  }

  logout(): void {
    localStorage.removeItem(this.userKey);
    this.userSubject.next(null);  // Emitimos usuario null en logout
    // Aquí podrías llamar al backend para invalidar sesión si tienes endpoint
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  hasRole(roleName: string): boolean {
    const user = this.getUser();
    return user?.roles.some((r) => r.nombre === roleName) || false;
  }

  getUsername(): string | null {
    return this.getUser()?.username || null;
  }
}
