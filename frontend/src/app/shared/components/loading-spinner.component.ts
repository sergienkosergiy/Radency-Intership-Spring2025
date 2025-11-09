import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex justify-center items-center" role="status">
      <div class="relative w-10 h-10">
        <div class="w-10 h-10 rounded-full absolute border-4 border-solid border-gray-200"></div>
        <div class="w-10 h-10 rounded-full animate-spin absolute border-4 border-solid border-blue-600 border-t-transparent"></div>
      </div>
      <span class="sr-only">Загрузка...</span>
    </div>
  `,
  styles: [`
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .animate-spin {
      animation: spin 1s linear infinite;
    }
  `]
})
export class LoadingSpinnerComponent {}