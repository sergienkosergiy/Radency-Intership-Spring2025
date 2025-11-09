import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, EventCreate } from '../../shared/api.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="submit()" class="max-w-2xl mx-auto p-4 space-y-4">
      <h1 class="text-2xl font-bold">{{ isEdit ? 'Редактировать' : 'Создать' }} мероприятие</h1>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Название</label>
          <input 
            type="text" 
            [(ngModel)]="event.title" 
            name="title"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Описание</label>
          <textarea 
            [(ngModel)]="event.description" 
            name="description"
            rows="3"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Место проведения</label>
          <input 
            type="text" 
            [(ngModel)]="event.location" 
            name="location"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Дата и время</label>
          <input 
            type="datetime-local" 
            [(ngModel)]="event.dateTime" 
            name="dateTime"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Категория</label>
          <select 
            [(ngModel)]="event.category"
            name="category"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option [ngValue]="null">-- Без категории --</option>
            <option *ngFor="let cat of categories" [value]="cat">{{cat}}</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Максимальное количество участников</label>
          <input 
            type="number" 
            [(ngModel)]="event.capacity" 
            name="capacity"
            min="0"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
        </div>

        <div class="flex items-center">
          <input 
            type="checkbox" 
            [(ngModel)]="event.isPublic" 
            name="isPublic"
            class="h-4 w-4 text-indigo-600 rounded border-gray-300"
          >
          <label class="ml-2 block text-sm text-gray-900">Публичное мероприятие</label>
        </div>
      </div>

      <div class="flex justify-between pt-4">
        <button 
          type="button"
          (click)="cancel()"
          class="btn bg-gray-500 hover:bg-gray-600"
        >
          Отмена
        </button>
        <button 
          type="submit"
          [disabled]="loading"
          class="btn"
        >
          {{ loading ? 'Сохранение...' : (isEdit ? 'Сохранить' : 'Создать') }}
        </button>
      </div>

      <div *ngIf="error" class="text-red-600 mt-4">
        {{error}}
      </div>
    </form>
  `
})
export class EventFormComponent {
  event: EventCreate = {
    title: '',
    description: '',
    location: '',
    dateTime: new Date().toISOString().slice(0, 16),
    capacity: null,
    isPublic: true,
    category: null
  };

  loading = false;
  error = '';
  categories: string[] = [];
  isEdit = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {
    this.loadCategories();
  }

  private loadCategories() {
    this.api.getCategories().subscribe({
      next: (cats) => this.categories = cats,
      error: () => this.error = 'Не удалось загрузить категории'
    });
  }

  submit() {
    if (this.loading) return;
    
    // Базовая валидация
    if (!this.event.title || !this.event.location || !this.event.dateTime) {
      this.error = 'Пожалуйста, заполните все обязательные поля';
      return;
    }
    
    this.loading = true;
    this.error = '';

    // Преобразуем дату в ISO формат
    const eventToSend = {
      ...this.event,
      dateTime: new Date(this.event.dateTime).toISOString()
    };

    this.api.createEvent(eventToSend).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error creating event:', err);
        this.error = 'Не удалось создать мероприятие. Пожалуйста, проверьте введенные данные.';
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/']);
  }
}