import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';
import { EventListItemDto } from '../../shared/models';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner.component';
import { ErrorMessageComponent } from '../../shared/components/error-message.component';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, LoadingSpinnerComponent, ErrorMessageComponent],
  template: `
    <section class="space-y-6">
      <header class="flex justify-between items-center">
        <h1 class="text-2xl font-bold">Мероприятия</h1>
        <a routerLink="/create" class="btn">Создать мероприятие</a>
      </header>

      <!-- Grid на десктопе, колонка на мобильном -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ng-container *ngIf="events$ | async as eventsList">
          <div *ngFor="let event of eventsList" class="card hover:shadow-lg transition-shadow">
          <h3 class="text-lg font-semibold mb-2">{{event.title}}</h3>
          
          <div class="text-sm text-gray-600 space-y-1 mb-4">
            <p>{{formatDate(event.dateTime)}}</p>
            <p>{{event.location}}</p>
            <p>Участников: {{event.participantCount}}/{{event.capacity || '∞'}}</p>
          </div>

          <div class="flex justify-between items-center">
            <a [routerLink]="['/events', event.id]" 
               class="text-blue-600 hover:underline">
              Подробнее
            </a>
            
            <ng-container *ngIf="event.capacity && event.participantCount >= event.capacity && !isParticipating(event); else joinBtn">
              <button class="btn bg-gray-400 cursor-not-allowed" disabled>Заполнено</button>
            </ng-container>
            <ng-template #joinBtn>
              <button *ngIf="event.isPublic" 
                      (click)="toggleParticipation(event)"
                      class="btn"
                      [class.bg-red-600]="isParticipating(event)"
                      [disabled]="loading[event.id] || (!isParticipating(event) && event.capacity && event.participantCount >= event.capacity)">
                {{ isParticipating(event) ? 'Отказаться' : (event.capacity && event.participantCount >= event.capacity ? 'Заполнено' : 'Участвовать') }}
              </button>
            </ng-template>
          </div>
          </div>
        </ng-container>
      </div>

      <div *ngIf="error" class="text-red-600">
        {{error}}
      </div>

      <div *ngIf="!(events$ | async)?.length && !error" class="text-center text-gray-600 py-8">
        Мероприятий пока нет
      </div>
    </section>
  `
})
export class EventsListComponent implements OnInit {
  events$ = new BehaviorSubject<EventListItemDto[]>([]);
  loading: { [key: string]: boolean } = {};
  error = '';
  participatingEvents = new Set<string>();

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadEvents();
    this.loadParticipatingEvents();
  }

  private loadEvents() {
    this.api.getPublicEvents().subscribe({
      next: (response) => {
        this.events$.next(response.items);
      },
      error: () => {
        this.error = 'Не удалось загрузить мероприятия';
      }
    });
  }

  private loadParticipatingEvents() {
    // TODO: Implement API call to get participating events
    this.api.getParticipatingEvents().subscribe({
      next: (eventIds) => {
        this.participatingEvents = new Set(eventIds);
      },
      error: () => {
        // Silent fail - non-critical functionality
      }
    });
  }

  formatDate(date: string) {
    return new Date(date).toLocaleString('ru', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  isParticipating(event: EventListItemDto): boolean {
    return this.participatingEvents.has(event.id);
  }

  toggleParticipation(event: EventListItemDto) {
    if (this.loading[event.id]) return;
    this.loading[event.id] = true;

    const action = this.isParticipating(event)
      ? this.api.leave(event.id)
      : this.api.join(event.id);

    action.subscribe({
      next: () => {
        // Update participation status
        if (this.isParticipating(event)) {
          this.participatingEvents.delete(event.id);
        } else {
          this.participatingEvents.add(event.id);
        }

        // Update event count in the list
        const currentEvents = this.events$.value;
        const updatedEvents = currentEvents.map(e => {
          if (e.id === event.id) {
            return {
              ...e,
              participantCount: e.participantCount + (this.isParticipating(event) ? 1 : -1)
            };
          }
          return e;
        });
        this.events$.next(updatedEvents);
      },
      error: () => {
        this.error = 'Не удалось изменить участие';
      },
      complete: () => {
        this.loading[event.id] = false;
      }
    });
  }
}