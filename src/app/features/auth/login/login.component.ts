import { Component, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly errorMessage = signal<string | null>(null);
  readonly isLoading = signal(false);

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.form.invalid) return;

    this.errorMessage.set(null);
    this.isLoading.set(true);

    const { email, password } = this.form.getRawValue();

    this.authService.login({ email: email!, password: password! }).subscribe({
  next: (response) => {
    this.isLoading.set(false);
    if (response.success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage.set(response.error ?? 'Error al iniciar sesión.');
    }
  },
  error: (err) => {
    this.isLoading.set(false);
    if (err.status === 401) {
      this.errorMessage.set('Email o contraseña incorrectos.');
    } else {
      this.errorMessage.set('No se pudo conectar con el servidor.');
    }
  }
});
  }
}