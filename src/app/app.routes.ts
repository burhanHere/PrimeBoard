import { Routes } from '@angular/router';
import { authGuard } from './cores/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth-module').then((m) => m.AuthModule),
  },
  {
    path: 'task',
    loadChildren: () =>
      import('./modules/tasks/tasks-module').then((m) => m.TaskModule),
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
