import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobApplicationService } from '../../core/services/job-application.service';
import { JobApplication } from '../../core/models/job-application.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-job-applications',
  standalone: true,
  imports: [DatePipe, FormsModule, NavbarComponent],
  templateUrl: './job-applications.component.html',
  styleUrl: './job-applications.component.css'
})
export class JobApplicationsComponent implements OnInit {
  private service = inject(JobApplicationService);
  private router = inject(Router);

  readonly applications = signal<JobApplication[]>([]);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly filterStatus = signal<string>('');
  readonly filterText = signal<string>('');

  readonly statusLabels: Record<string, string> = {
    Applied: 'Aplicado',
    PhoneScreen: 'Phone Screen',
    TechnicalInterview: 'Entrevista Técnica',
    Interview: 'Entrevista',
    Offer: 'Oferta',
    Rejected: 'Rechazado',
    Withdrawn: 'Retirado'
  };

  readonly statuses = Object.keys(this.statusLabels);

  readonly filtered = computed(() => {
    let result = this.applications();

    const status = this.filterStatus();
    if (status) {
      result = result.filter(a => a.currentStatus === status);
    }

    const text = this.filterText().toLowerCase().trim();
    if (text) {
      result = result.filter(a =>
        a.companyName.toLowerCase().includes(text) ||
        a.position.toLowerCase().includes(text)
      );
    }

    return result;
  });

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (data) => {
        this.applications.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las postulaciones.');
        this.isLoading.set(false);
      }
    });
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToCreate(): void {
    this.router.navigate(['/job-applications/new']);
  }

  goToDetail(id: string): void {
    this.router.navigate(['/job-applications', id]);
  }

  clearFilters(): void {
    this.filterStatus.set('');
    this.filterText.set('');
  }

  goToEdit(event: Event, id: string): void {
  event.stopPropagation();
  this.router.navigate(['/job-applications', id, 'edit']);
  }
}