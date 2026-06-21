import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding: 20px;">
      <h2>Iniciar Sesión</h2>
      <div style="margin-bottom: 10px;">
        <input [(ngModel)]="username" placeholder="Usuario" style="padding: 5px;">
      </div>
      <div style="margin-bottom: 10px;">
        <input [(ngModel)]="password" type="password" placeholder="Contraseña" style="padding: 5px;">
      </div>
      <button (click)="onLogin()" style="padding: 5px 10px;">Entrar</button>
      <p style="color: red;" *ngIf="errorMsg">{{ errorMsg }}</p>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.authService.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: () => {
        this.errorMsg = 'Credenciales incorrectas';
      }
    });
  }
}