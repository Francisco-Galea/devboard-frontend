import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { DashboardService } from '../../core/services/dashboard.service';
import { AuthService } from '../../core/services/auth.service';
import { DashboardData } from '../../core/models/dashboard.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DatePipe, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: 'dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly data = signal<DashboardData | null>(null);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);

  readonly statusLabels: Record<string, string> = {
    Applied: 'Aplicado',
    PhoneScreen: 'Phone Screen',
    TechnicalInterview: 'Entrevista Técnica',
    Interview: 'Entrevista',
    Offer: 'Oferta',
    Rejected: 'Rechazado',
    Withdrawn: 'Retirado'
  };

  ngOnInit(): void {
    this.dashboardService.getDashboard().subscribe({
      next: (data) => {
        this.data.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los datos del dashboard.');
        this.isLoading.set(false);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToApplications(): void {
  this.router.navigate(['/job-applications']);
  }

  goToApplication(jobApplicationId: string): void {
  this.router.navigate(['/job-applications', jobApplicationId]);
  }

  goToContacts(): void {
  this.router.navigate(['/contacts']);
  }

  daysUntil(dateString: string): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateString);
    target.setHours(0, 0, 0, 0);
    return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  }
}