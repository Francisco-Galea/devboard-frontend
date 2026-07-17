import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { Contact } from '../../core/models/contact.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [FormsModule, NavbarComponent],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.css'
})
export class ContactsComponent implements OnInit {
  private service = inject(ContactService);
  private router = inject(Router);

  readonly contacts = signal<Contact[]>([]);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly filterText = signal('');

  readonly filtered = computed(() => {
    const text = this.filterText().toLowerCase().trim();
    if (!text) return this.contacts();
    return this.contacts().filter(c =>
      c.fullName.toLowerCase().includes(text) ||
      c.company?.toLowerCase().includes(text) ||
      c.role?.toLowerCase().includes(text)
    );
  });

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (data) => {
        this.contacts.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los contactos.');
        this.isLoading.set(false);
      }
    });
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToCreate(): void {
    this.router.navigate(['/contacts/new']);
  }

  goToDetail(id: string): void {
    this.router.navigate(['/contacts', id]);
  }
}