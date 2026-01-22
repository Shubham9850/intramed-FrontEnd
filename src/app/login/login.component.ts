import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RegistrationService } from '../Services/registration.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  password = '';
  private readonly GENERIC_PASSWORD = 'IntraMed@123';
  errorMessage: string | null = null;
  isSubmitting = false;
  successMessage: string = '';

  constructor(
    private service: RegistrationService,
    private router: Router
  ) { }

  login(): void {
    this.errorMessage = null;
    this.successMessage = '';

    if (!this.password) {
      this.errorMessage = 'Password is required.';
      return;
    }

    if (this.password !== this.GENERIC_PASSWORD) {
      this.errorMessage = 'Invalid password';
      return;
    }

    this.successMessage = 'Login successful';
    this.router.navigate(['/login-success']);
  }
}
