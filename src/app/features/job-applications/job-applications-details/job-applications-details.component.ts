import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobApplicationService } from '../../../core/services/job-application.service';
import { InterviewService } from '../../../core/services/interview.service';
import { JobApplicationDetail } from '../../../core/models/job-application.model';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { ToastService } from '../../../shared/toast/toast.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-job-application-detail',
  standalone: true,
  imports: [DatePipe, ReactiveFormsModule, NavbarComponent, ConfirmModalComponent],
  templateUrl: './job-applications-details.component.html',
  styleUrl: './job-applications-details.component.css'
})
export class JobApplicationDetailComponent implements OnInit {
  private service = inject(JobApplicationService);
  private interviewService = inject(InterviewService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private toastService = inject(ToastService);

  readonly showDeleteModal = signal(false);
  readonly data = signal<JobApplicationDetail | null>(null);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly isChangingStatus = signal(false);
  readonly isDeleting = signal(false);
  readonly showStatusForm = signal(false);
  readonly showInterviewForm = signal(false);
  readonly isSavingInterview = signal(false);
  readonly isDeletingInterview = signal<string | null>(null);

  readonly statusForm = this.fb.group({
    newStatus: ['', Validators.required],
    notes: ['']
  });

  readonly interviewForm = this.fb.group({
    type: ['', Validators.required],
    scheduledAt: ['', Validators.required],
    notes: ['']
  });

  readonly statusLabels: Record<string, string> = {
    Applied: 'Aplicado',
    PhoneScreen: 'Phone Screen',
    TechnicalInterview: 'Entrevista Técnica',
    Interview: 'Entrevista',
    Offer: 'Oferta',
    Rejected: 'Rechazado',
    Withdrawn: 'Retirado'
  };

  readonly interviewTypes = [
    'PhoneScreen',
    'TechnicalInterview',
    'Interview',
    'HRInterview',
    'CultureFit',
    'Final'
  ];

  readonly interviewTypeLabels: Record<string, string> = {
    PhoneScreen: 'Phone Screen',
    TechnicalInterview: 'Entrevista Técnica',
    Interview: 'Entrevista General',
    HRInterview: 'Entrevista RRHH',
    CultureFit: 'Culture Fit',
    Final: 'Entrevista Final'
  };

  readonly statuses = Object.keys(this.statusLabels);

  private id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.loadData();
  }

  loadData(): void {
    this.isLoading.set(true);
    this.service.getById(this.id).subscribe({
      next: (data) => {
        this.data.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar la postulación.');
        this.isLoading.set(false);
      }
    });
  }

  onChangeStatus(): void {
  if (this.statusForm.invalid) return;

  this.isChangingStatus.set(true);
  const raw = this.statusForm.getRawValue();

  this.service.changeStatus(this.id, {
    newStatus: raw.newStatus!,
    notes: raw.notes || null
  }).subscribe({
    next: () => {
      this.isChangingStatus.set(false);
      this.showStatusForm.set(false);
      this.statusForm.reset();
      this.toastService.show('Estado actualizado.');
      this.loadData();
    },
    error: () => {
      this.isChangingStatus.set(false);
      this.toastService.show('No se pudo cambiar el estado.', 'error');
      this.error.set('No se pudo cambiar el estado.');
    }
  });
}

  onCreateInterview(): void {
  if (this.interviewForm.invalid) return;

  this.isSavingInterview.set(true);
  const raw = this.interviewForm.getRawValue();

  this.interviewService.create({
    jobApplicationId: this.id,
    type: raw.type!,
    notes: raw.notes || null,
    scheduledAt: new Date(raw.scheduledAt!).toISOString()
  }).subscribe({
    next: () => {
      this.isSavingInterview.set(false);
      this.showInterviewForm.set(false);
      this.interviewForm.reset();
      this.toastService.show('Entrevista agregada.');
      this.loadData();
    },
    error: () => {
      this.isSavingInterview.set(false);
      this.toastService.show('No se pudo crear la entrevista.', 'error');
      this.error.set('No se pudo crear la entrevista.');
    }
  });
}

  onDeleteInterview(interviewId: string): void {
    if (!confirm('¿Seguro que querés eliminar esta entrevista?')) return;

    this.isDeletingInterview.set(interviewId);
    this.interviewService.delete(interviewId).subscribe({
      next: () => {
        this.isDeletingInterview.set(null);
        this.loadData();
      },
      error: () => {
        this.isDeletingInterview.set(null);
        this.error.set('No se pudo eliminar la entrevista.');
      }
    });
  }

  onDelete(): void {
  this.showDeleteModal.set(true);
}

onDeleteConfirmed(): void {
  this.showDeleteModal.set(false);
  this.isDeleting.set(true);
  this.service.delete(this.id).subscribe({
    next: () => {
      this.toastService.show('Postulación eliminada.');
      this.router.navigate(['/job-applications']);
    },
    error: () => {
      this.isDeleting.set(false);
      this.toastService.show('No se pudo eliminar la postulación.', 'error');
      this.error.set('No se pudo eliminar la postulación.');
    }
  });
}

  goToEdit(): void {
    this.router.navigate(['/job-applications', this.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/job-applications']);
  }
}