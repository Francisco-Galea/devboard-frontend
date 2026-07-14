import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'job-applications',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/job-applications/job-applications.component')
        .then(m => m.JobApplicationsComponent)
  },
  {
  path: 'job-applications/new',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/job-applications/job-applications-form/job-applications-form.component')
      .then(m => m.JobApplicationFormComponent)
  },
  {
  path: 'job-applications/:id/edit',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/job-applications/job-applications-form/job-applications-form.component')
      .then(m => m.JobApplicationFormComponent)
  },
];