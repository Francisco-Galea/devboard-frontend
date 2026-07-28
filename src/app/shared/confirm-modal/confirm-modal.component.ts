import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  template: `
    <div class="overlay">
      <div class="modal">
        <p class="message">{{ message() }}</p>
        <div class="actions">
          <button class="btn-secondary" (click)="cancelled.emit()">Cancelar</button>
          <button class="btn-danger" (click)="confirmed.emit()">{{ confirmLabel() }}</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      background: white;
      border-radius: 10px;
      padding: 2rem;
      width: 100%;
      max-width: 380px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    }

    .message {
      margin: 0 0 1.5rem;
      font-size: 1rem;
      color: #1a1a2e;
      text-align: center;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }

    .btn-secondary {
      background: white;
      color: #444;
      border: 1px solid #ddd;
      padding: 0.625rem 1.25rem;
      border-radius: 6px;
      font-size: 0.9rem;
      cursor: pointer;
      &:hover { background: #f5f5f5; }
    }

    .btn-danger {
      background: #c62828;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      &:hover { background: #b71c1c; }
    }
  `]
})
export class ConfirmModalComponent {
  readonly message = input<string>('¿Estás seguro?');
  readonly confirmLabel = input<string>('Eliminar');
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}