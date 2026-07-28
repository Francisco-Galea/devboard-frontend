import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    @if (toastService.toast(); as t) {
      <div class="toast" [class.error]="t.type === 'error'">
        {{ t.message }}
      </div>
    }
  `,
  styles: [`
    .toast {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      background: #2e7d32;
      color: white;
      padding: 0.875rem 1.25rem;
      border-radius: 8px;
      font-size: 0.9rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 2000;
      animation: fadeIn 0.2s ease;

      &.error {
        background: #c62828;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ToastComponent {
  readonly toastService = inject(ToastService);
}