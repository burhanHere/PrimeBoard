import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../../cores/services/auth-service/auth-service';
import { HttpErrorResponse } from '@angular/common/http';
import { UserDTO } from '../../../cores/models/user-dto';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  public loginForm: FormGroup;
  private authService: AuthService = inject(AuthService);
  private messageService = inject(MessageService);
  private router: Router = inject(Router);

  constructor() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required]),
    });
  }

  public login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
    } else {
      this.authService
        .getUserByEmail(this.loginForm.get('email')?.value)
        .subscribe({
          next: (response: UserDTO[]) => {
            console.log('login response:', response);
            console.log('login response password:', response[0].password);
            if (
              response[0].password === this.loginForm.get('password')?.value
            ) {
              console.log('Login successful:', response);
              this.router.navigateByUrl('/task');
            } else {
              console.log('login failed due to password mismatch!');
              this.loginForm.get('password')?.setValue('');
              this.loginForm.markAllAsTouched();
            }
          },
          error: (error: HttpErrorResponse) => {
            console.error('login failed:', error);
            this.messageService.add({
              severity: 'error',
              summary: 'login Failed',
              detail: error.error?.message || 'An error occurred during login.',
            });
            this.loginForm.reset();
          },
        });
    }
  }
}
