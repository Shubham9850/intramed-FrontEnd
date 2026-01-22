import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RegistrationService } from '../Services/registration.service';
import { Router } from '@angular/router';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  constructor(
    private service: RegistrationService,
    private router: Router
  ) { }

  currentStep = 1;
  text = 'CONTACT INFORMATION';

  errorMessage: string | null = null;
  isSubmitting = false;

  formData = {
    firstName: '',
    lastName: '',
    state: '',
    email: '',
    confirmEmail: '',
    newsletter: false
  };

  onSubmit(form: any): void {
    console.log(this.formData.newsletter);
    if (form.invalid || this.formData.email !== this.formData.confirmEmail) {
      return;
    }
    //console.log(this.currentStep);
    this.currentStep = 2;
    if (this.currentStep == 2) {
     // console.log('**', this.currentStep);
      this.text='COMPLETE'
    }


    this.service.create(this.formData.email, this.formData)
      .subscribe({
        next: (response: HttpResponse<any>) => {
          
          const location = response.headers.get('Location');

          console.log('Created registration at:', location);
          this.isSubmitting = true;

          this.router.navigate(['/complete']);
        },
        error: (error: HttpErrorResponse) => {
          this.isSubmitting = false;

          if (error.status === 400) {
            // Swagger: Bad Request
            this.errorMessage =
              typeof error.error === 'string'
                ? error.error
                : 'Invalid request. Please check the form fields.';
          }
          else if (error.status === 0) {
            this.errorMessage = 'Unable to reach server.';
          }
          else {
            this.errorMessage = 'Unexpected error occurred.';
          }
        }
      });
  }

}
