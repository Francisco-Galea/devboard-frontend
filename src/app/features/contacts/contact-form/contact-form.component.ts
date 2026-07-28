import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { ToastService } from '../../../shared/toast/toast.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, NavbarComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css'
})
export class ContactFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ContactService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toastService = inject(ToastService);
  
  readonly isEditing = signal(false);
  readonly isLoading = signal(false);
  readonly isSaving = signal(false);
  readonly error = signal<string | null>(null);

  private editId: string | null = null;

  readonly form = this.fb.group({
    fullName: ['', Validators.required],
    company: [''],
    role: [''],
    email: ['', Validators.email],
    linkedInUrl: [''],
    notes: ['']
  });

  ngOnInit(): void {
    this.editId = this.route.snapshot.paramMap.get('id');

    if (this.editId) {
      this.isEditing.set(true);
      this.isLoading.set(true);

      this.service.getById(this.editId).subscribe({
        next: (data) => {
          this.form.patchValue({
            fullName: data.fullName,
            company: data.company ?? '',
            role: data.role ?? '',
            email: data.email ?? '',
            linkedInUrl: data.linkedInUrl ?? '',
            notes: data.notes ?? ''
          });
          this.isLoading.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar el contacto.');
          this.isLoading.set(false);
        }
      });
    }
  }

  onSubmit(): void {
  if (this.form.invalid) return;

  this.isSaving.set(true);
  this.error.set(null);

  const raw = this.form.getRawValue();
  const request = {
    fullName: raw.fullName!,
    company: raw.company || null,
    role: raw.role || null,
    email: raw.email || null,
    linkedInUrl: raw.linkedInUrl || null,
    notes: raw.notes || null
  };

  const operation = this.isEditing()
    ? this.service.update(this.editId!, request)
    : this.service.create(request);

  operation.subscribe({
    next: () => {
      this.isSaving.set(false);
      this.toastService.show(
        this.isEditing() ? 'Contacto actualizado.' : 'Contacto creado.'
      );
      this.router.navigate(['/contacts']);
    },
    error: () => {
      this.isSaving.set(false);
      this.toastService.show('No se pudo guardar el contacto.', 'error');
      this.error.set('No se pudo guardar el contacto.');
    }
  });
}

  goBack(): void {
    this.router.navigate(['/contacts']);
  }
}