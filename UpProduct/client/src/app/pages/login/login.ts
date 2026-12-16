import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import type { LoginRequest } from '../../core/models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isLoading = false;
  submitted = false;
  errorMessage = '';

  successMessage =
    this.route.snapshot.queryParamMap.get('registered') === 'true'
      ? 'Votre compte a été créé avec succès. Veuillez vous connecter.'
      : '';

  fieldErrors: Record<string, string> = {};

  form = {
    email: '',
    password: '',
  };

  private validateForm(): boolean {
    this.fieldErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.form.email.trim())) {
      this.fieldErrors['email'] =
        'Veuillez saisir une adresse e-mail valide.';
    }

    if (this.form.password.length < 8) {
      this.fieldErrors['password'] =
        'Le mot de passe doit contenir au moins 8 caractères.';
    }

    return Object.keys(this.fieldErrors).length === 0;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.isLoading || !this.validateForm()) {
      return;
    }

    const payload: LoginRequest = {
      email: this.form.email.trim(),
      password: this.form.password,
    };

    this.isLoading = true;
    this.successMessage = '';

    this.authService.login(payload).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        const role = response.data.user.role;
        console.log(response.data.user.name)
        console.log(response.data.user.email)

        switch (role) {
          case 'TESTER':
            this.router.navigate(['/']);
            break;

          case 'BRAND':
            this.router.navigate(['/dashboard']);
            break;

          default:
            this.errorMessage = 'Rôle utilisateur inconnu.';
            break;
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message ||
          'Adresse e-mail ou mot de passe incorrect.';
      },
    });
  }
}