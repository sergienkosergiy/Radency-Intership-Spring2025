import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/api.service';
import { CalendarComponent } from '../../calendar.component';

@Component({
  selector: 'app-my-events',
  standalone: true,
  imports: [CommonModule, RouterLink, CalendarComponent],
  template: `
    <div class="space-y-6">
      <header class="flex justify-between items-center">
        <h1 class="text-2xl font-bold">Мои мероприятия</h1>
        <div class="space-x-2">
          <button (click)="prevMonth()" class="btn">❮</button>
          <span class="inline-block min-w-[180px] text-center">
            {{formatMonth(currentDate)}}
          </span>
          <button (click)="nextMonth()" class="btn">❯</button>
        </div>
      </header>

      <!-- Календарь на всю ширину -->
      <app-calendar></app-calendar>

      <!-- Список мероприятий текущего месяца -->
      <section class="space-y-4">
        <h2 class="text-xl font-semibold">Запланировано</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div *ngFor="let event of myEvents" class="card hover:shadow-lg transition-shadow">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="font-semibold">{{event.title}}</h3>
                <p class="text-sm text-gray-600">{{formatDate(event.dateTime)}}</p>
              </div>
              <a [routerLink]="['/events', event.id]" 
                 class="text-blue-600 hover:underline">
                Подробнее
              </a>
            </div>
          </div>
        </div>

        <div *ngIf="!myEvents.length" class="text-center text-gray-600 py-8">
          В этом месяце нет мероприятий
        </div>

        <div *ngIf="error" class="text-red-600">
          {{error}}
        </div>
      </section>
    </div>
  `
})
export class MyEventsComponent {
  currentDate = new Date();
  myEvents: { id: string; title: string; dateTime: string }[] = [];
  error = '';

  constructor(private api: ApiService) {
    this.loadEvents();
  }

  prevMonth() {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1);
    this.loadEvents();
  }

  nextMonth() {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1);
    this.loadEvents();
  }

  formatMonth(date: Date) {
    return date.toLocaleString('ru', { month: 'long', year: 'numeric' });
  }

  formatDate(date: string) {
    return new Date(date).toLocaleString('ru', {
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  private loadEvents() {
    const month = this.currentDate.getMonth() + 1;
    const year = this.currentDate.getFullYear();
    
    this.api.myEvents({ month, year }).subscribe({
      next: events => this.myEvents = events,
      error: () => this.error = 'Не удалось загрузить мероприятия'
    });
  }
}