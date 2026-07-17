import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../../core/services/contact.service';
import { Contact } from '../../../core/models/contact.model';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [DatePipe, NavbarComponent],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.css'
})
export class ContactDetailComponent implements OnInit {
  private service = inject(ContactService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly data = signal<Contact | null>(null);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly isDeleting = signal(false);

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
    if (!confirm('¿Seguro que querés eliminar este contacto?')) return;

    this.isDeleting.set(true);
    this.service.delete(this.id).subscribe({
      next: () => this.router.navigate(['/contacts']),
      error: () => {
        this.isDeleting.set(false);
        this.error.set('No se pudo eliminar el contacto.');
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