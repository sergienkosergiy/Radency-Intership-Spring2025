import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" 
         class="rounded-lg bg-red-50 p-4 text-sm text-red-600 flex items-start"
         role="alert">
      <svg class="w-5 h-5 inline mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z">
        </path>
      </svg>
      <div class="flex-1">
        {{ message }}
        <button *ngIf="retryAction" 
                (click)="retryAction()" 
                class="ml-2 underline hover:no-underline">
          Повторить
        </button>
      </div>
    </div>
  `
})
export class ErrorMessageComponent {
  @Input() message = '';
  @Input() retryAction?: () => void;
}