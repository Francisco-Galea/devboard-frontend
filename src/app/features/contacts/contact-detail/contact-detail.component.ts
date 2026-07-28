import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../../core/services/contact.service';
import { Contact } from '../../../core/models/contact.model';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { ToastService } from '../../../shared/toast/toast.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [DatePipe, NavbarComponent, ConfirmModalComponent],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.css'
})
export class ContactDetailComponent implements OnInit {
  private service = inject(ContactService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toastService = inject(ToastService);

  readonly data = signal<Contact | null>(null);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly isDeleting = signal(false);
  readonly showDeleteModal = signal(false);

  private id!: string;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.service.getById(this.id).subscribe({
      next: (data) => {
        this.data.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el contacto.');
        this.isLoading.set(false);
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
      this.toastService.show('Contacto eliminado.');
      this.router.navigate(['/contacts']);
    },
    error: () => {
      this.isDeleting.set(false);
      this.toastService.show('No se pudo eliminar el contacto.', 'error');
      this.error.set('No se pudo eliminarel contacto.');
    }
  });
}

  goToEdit(): void {
    this.router.navigate(['/contacts', this.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/contacts']);
  }
}