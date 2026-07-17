import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobApplicationService } from '../../../core/services/job-application.service';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [ReactiveFormsModule, NavbarComponent],
  templateUrl: './job-applications-form.component.html',
  styleUrl: './job-applications-form.component.css'
})
export class JobApplicationFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(JobApplicationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly isEditing = signal(false);
  readonly isLoading = signal(false);
  readonly isSaving = signal(false);
  readonly error = signal<string | null>(null);

  private editId: string | null = null;

  readonly form = this.fb.group({
    companyName: ['', Validators.required],
    position: ['', Validators.required],
    jobUrl: [''],
    notes: [''],
    appliedAt: ['', Validators.required],
    contactId: ['']
  });

  readonly statuses = [
    'Applied', 'PhoneScreen', 'TechnicalInterview',
    'Interview', 'Offer', 'Rejected', 'Withdrawn'
  ];

  ngOnInit(): void {
    this.editId = this.route.snapshot.paramMap.get('id');

    if (this.editId) {
      this.isEditing.set(true);
      this.isLoading.set(true);

      this.service.getById(this.editId).subscribe({
        next: (data) => {
          this.form.patchValue({
            companyName: data.companyName,
            position: data.position,
            jobUrl: data.jobUrl ?? '',
            notes: data.notes ?? '',
            appliedAt: this.toDateInputValue(data.appliedAt),
            contactId: data.contactId ?? ''
          });
          this.isLoading.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar la postulación.');
          this.isLoading.set(false);
        }
      });
    } else {
      this.form.patchValue({
        appliedAt: this.toDateInputValue(new Date().toISOString())
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isSaving.set(true);
    this.error.set(null);

    const raw = this.form.getRawValue();
    const request = {
      companyName: raw.companyName!,
      position: raw.position!,
      jobUrl: raw.jobUrl || null,
      notes: raw.notes || null,
      appliedAt: new Date(raw.appliedAt!).toISOString(),
      contactId: raw.contactId || null
    };

    const operation = this.isEditing()
      ? this.service.update(this.editId!, request)
      : this.service.create(request);

    operation.subscribe({
      next: () => {
        this.isSaving.set(false);
        this.router.navigate(['/job-applications']);
      },
      error: () => {
        this.isSaving.set(false);
        this.error.set('No se pudo guardar la postulación.');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/job-applications']);
  }

  private toDateInputValue(isoString: string): string {
    return isoString.split('T')[0];
  }
}