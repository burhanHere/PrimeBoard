import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { validateEqual } from '../../../shared/validators/EquilatyValidator';
import { AuthService } from '../../../cores/services/auth-service/auth-service';
import { RegisterDTO } from '../../../cores/models/register-dto';
import { HttpErrorResponse } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  public registerForm: FormGroup;
  private authService: AuthService = inject(AuthService);
  private messageService = inject(MessageService);
  private router: Router = inject(Router);

  constructor() {
    this.registerForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d]{8,}$'),
      ]),
      confirmPassword: new FormControl('', [Validators.required]),
    });
    // one the form is cfeated then we will be able to target the password control to be added as traget from control for confirm password validation
    this.registerForm
      .get('confirmPassword')
      ?.setValidators([
        Validators.required,
        validateEqual(this.registerForm.get('password') as FormControl),
      ]);
  }

  public register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
    } else {
      const registerUser: RegisterDTO = {
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
      };
      this.authService.register(registerUser).subscribe({
        next: (response: any) => {
          console.log('Registration successful:', response);
          this.router.navigateByUrl('/auth/login');
        },
        error: (error: HttpErrorResponse) => {
          console.error('Registration failed:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Registration Failed',
            detail:
              error.error?.message || 'An error occurred during registration.',
          });
          this.registerForm.reset();
        },
      });
    }
  }
}
