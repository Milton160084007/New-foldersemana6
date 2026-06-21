import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="padding: 20px;">
      <h2>Bienvenido, {{ username }}!</h2>
      <p>Has iniciado sesión correctamente y tu sesión ha sido validada por el backend y almacenada en localStorage.</p>
      <button (click)="logout()">Cerrar sesión</button>
    </div>
  `
})
export class HomeComponent {
  username = localStorage.getItem('currentUser');

  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}