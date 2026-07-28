import { Component, inject, signal, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { Contact } from '../../core/models/contact.model';
import { ToastService } from '../toast/toast.service';

@Component({
  selector: 'app-contact-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-modal.component.html',
  styleUrl: './contact-modal.component.css'
})
export class ContactModalComponent {
  private fb = inject(FormBuilder);
  private contactService = inject(ContactService);
  private toastService = inject(ToastService);

  readonly contactCreated = output<Contact>();
  readonly closed = output<void>();

  readonly isSaving = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    fullName: ['', Validators.required],
    company: [''],
    role: [''],
    email: ['', Validators.email],
    linkedInUrl: [''],
    notes: ['']
  });

  onSubmit(): void {
  if (this.form.invalid) return;

  this.isSaving.set(true);
  this.error.set(null);

  const raw = this.form.getRawValue();

  this.contactService.create({
    fullName: raw.fullName!,
    company: raw.company || null,
    role: raw.role || null,
    email: raw.email || null,
    linkedInUrl: raw.linkedInUrl || null,
    notes: raw.notes || null
  }).subscribe({
    next: (contact) => {
      this.isSaving.set(false);
      this.toastService.show('Contacto creado.');
      this.contactCreated.emit(contact);
    },
    error: () => {
      this.isSaving.set(false);
      this.toastService.show('No se pudo crear el contacto.', 'error');
      this.error.set('No se pudo crear el contacto.');
    }
  });
}

  onClose(): void {
    this.closed.emit();
  }
}