import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssistantService } from './assistant.service';

@Component({
  selector: 'app-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="max-w-2xl">
      <h2 class="text-xl font-semibold mb-4">Ассистент</h2>
      <p class="text-sm text-gray-600 mb-4">Задайте мне вопрос о ваших мероприятиях</p>
      
      <div class="space-y-3">
        <textarea 
          class="input" 
          rows="4" 
          [(ngModel)]="question" 
          placeholder="Например: Когда моё следующее мероприятие? Сколько мероприятий я организую?"
        ></textarea>
        
        <button class="btn" (click)="ask()" [disabled]="loading">
          {{ loading ? 'Загрузка...' : 'Спросить' }}
        </button>
      </div>
      
      <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded shadow" *ngIf="answer">
        <h3 class="font-semibold text-blue-900 mb-2">Ответ:</h3>
        <p class="text-blue-800 whitespace-pre-wrap">{{ answer }}</p>
      </div>

      <div class="mt-4 p-4 bg-red-50 border border-red-200 rounded" *ngIf="error">
        <p class="text-red-800">{{ error }}</p>
      </div>
    </section>
  `
})
export class AssistantComponent {
  question = '';
  answer = '';
  error = '';
  loading = false;

  constructor(private svc: AssistantService) {}

  ask() {
    if (!this.question.trim()) {
      this.error = 'Пожалуйста, введите вопрос.';
      return;
    }

    this.loading = true;
    this.answer = '';
    this.error = '';

    this.svc.ask(this.question).subscribe({
      next: (res: any) => { 
        this.answer = res.answer || res; 
        this.loading = false; 
      },
      error: (err: any) => {
        this.error = 'Ошибка при получении ответа. Попробуйте позже.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
