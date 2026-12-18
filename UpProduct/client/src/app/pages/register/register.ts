import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';
  submitted = false;

  fieldErrors: Record<string, string> = {};

  form = {
    name: '',
    email: '',
    password: '',
    role: 'TESTER' as 'TESTER' | 'BRAND',
    brandName: '',
  };

  selectRole(role: 'TESTER' | 'BRAND'): void {
    this.form.role = role;
  }

  private validateForm(): boolean {
    this.fieldErrors = {};

    // Nom
    if (this.form.name.trim().length < 2) {
      this.fieldErrors['name'] =
        'Le nom doit contenir au moins 2 caractères.';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.form.email.trim())) {
      this.fieldErrors['email'] =
        'Veuillez saisir une adresse email valide.';
    }

    // Mot de passe
    if (this.form.password.length < 8) {
      this.fieldErrors['password'] =
        'Le mot de passe doit contenir au moins 8 caractères.';
    }

    // Nom de marque
    if (
      this.form.role === 'BRAND' &&
      this.form.brandName.trim().length < 2
    ) {
      this.fieldErrors['brandName'] =
        'Le nom de la marque doit contenir au moins 2 caractères.';
    }

    return Object.keys(this.fieldErrors).length === 0;
  }

  private handleError(error: HttpErrorResponse): void {
    switch (error.status) {
      case 400:
      case 422:
        this.errorMessage =
          error.error?.message ||
          'Veuillez vérifier les informations saisies.';
        break;

      case 409:
        this.fieldErrors['email'] =
          error.error?.message ||
          'Cette adresse email est déjà utilisée.';
        break;

      case 429:
        this.errorMessage =
          'Trop de tentatives. Veuillez réessayer ultérieurement.';
        break;

      case 500:
        this.errorMessage =
          'Une erreur serveur est survenue. Veuillez réessayer.';
        break;

      case 0:
        this.errorMessage =
          'Impossible de contacter le serveur.';
        break;

      default:
        this.errorMessage =
          error.error?.message ||
          "Une erreur est survenue lors de l'inscription.";
        break;
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.isLoading || !this.validateForm()) {
      return;
    }

    const { brandName, ...userData } = this.form;

    const payload = {
      ...userData,
      ...(this.form.role === 'BRAND' && { brandName }),
    };

    this.isLoading = true;

    this.authService.register(payload).subscribe({
      next: () => {
        this.isLoading = false;

        this.router.navigate(['/login'], {
          queryParams: { registered: true },
          replaceUrl: true,
        });
      },

      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.handleError(error);
      },
    });
  }
}