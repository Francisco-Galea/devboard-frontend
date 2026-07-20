import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { RegisterComponent } from './features/auth/register/register.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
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
  {
    path: 'job-applications/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/job-applications/job-applications-details/job-applications-details.component')
        .then(m => m.JobApplicationDetailComponent)
  },

  {
    path: 'contacts',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/contacts/contacts.component')
        .then(m => m.ContactsComponent)
  },
  {
    path: 'contacts/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/contacts/contact-form/contact-form.component')
        .then(m => m.ContactFormComponent)
  },
  {
    path: 'contacts/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/contacts/contact-form/contact-form.component')
        .then(m => m.ContactFormComponent)
  },
  {
    path: 'contacts/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/contacts/contact-detail/contact-detail.component')
        .then(m => m.ContactDetailComponent)
  },
];