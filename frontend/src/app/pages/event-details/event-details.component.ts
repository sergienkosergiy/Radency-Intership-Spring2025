import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';
import { EventDetailsDto } from '../../shared/models';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog.component';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
  template: `
     <div class="space-y-6" *ngIf="event$ | async as event">
      <!-- Заголовок и действия -->
      <header class="flex justify-between items-start">
        <div>
          <h1 class="text-2xl font-bold">{{event.title}}</h1>
          <p class="text-gray-600">{{formatDate(event.dateTime)}}</p>
        </div>
        <div class="space-x-2">
          <button *ngIf="canEdit" (click)="toggleEdit()" class="btn">
            {{ isEditing ? 'Отмена' : 'Редактировать' }}
          </button>
          <button *ngIf="canEdit" (click)="deleteEvent()" class="btn bg-red-600">
            Удалить
          </button>
        </div>
      </header>

      <!-- Форма редактирования -->
      <form *ngIf="isEditing" [formGroup]="form" (ngSubmit)="save()" class="card space-y-4">
        <div>
          <label class="block text-sm font-medium">Название</label>
          <input formControlName="title" class="input">
          <div *ngIf="form.controls.title.invalid && form.controls.title.touched" 
               class="text-sm text-red-600 mt-1">
            Введите название (минимум 3 символа)
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium">Описание</label>
          <textarea formControlName="description" class="input" rows="4"></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium">Дата и время</label>
          <input type="datetime-local" formControlName="dateTime" class="input">
        </div>

        <div>
          <label class="block text-sm font-medium">Место</label>
          <input formControlName="location" class="input">
        </div>

        <div>
          <label class="block text-sm font-medium">Максимум участников</label>
          <input type="number" formControlName="capacity" class="input">
        </div>

        <div class="flex items-center gap-2">
          <input type="checkbox" formControlName="isPublic" id="isPublic">
          <label for="isPublic" class="text-sm font-medium">Публичное мероприятие</label>
        </div>

        <div class="flex gap-2">
          <button type="submit" class="btn" [disabled]="form.invalid || saving">
            Сохранить
          </button>
          <button type="button" class="btn bg-gray-500" (click)="toggleEdit()">
            Отмена
          </button>
        </div>
      </form>

      <!-- Информация о мероприятии -->
      <div *ngIf="!isEditing" class="space-y-6">
        <div class="card">
          <h3 class="font-semibold mb-2">Описание</h3>
          <p class="text-gray-700">{{event.description}}</p>
        </div>

        <div class="card">
          <h3 class="font-semibold mb-2">Детали</h3>
          <dl class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt class="text-sm text-gray-600">Место</dt>
              <dd>{{event.location}}</dd>
            </div>
            <div>
              <dt class="text-sm text-gray-600">Участники</dt>
              <dd>{{event.participantCount}}/{{event.capacity || '∞'}}</dd>
            </div>
            <div>
              <dt class="text-sm text-gray-600">Организатор</dt>
              <dd>{{event.organizerId}}</dd>
            </div>
            <div>
              <dt class="text-sm text-gray-600">Тип</dt>
              <dd>{{event.isPublic ? 'Публичное' : 'Частное'}}</dd>
            </div>
          </dl>
        </div>

        <div class="card">
          <h3 class="font-semibold mb-2">Участники</h3>
          <div *ngIf="event.participants && event.participants.length; else noParticipants">
            <div class="flex flex-wrap gap-2">
              <div *ngFor="let p of event.participants" class="px-2 py-1 rounded bg-gray-100 text-sm">
                {{p.fullName}}
              </div>
            </div>
          </div>
          <ng-template #noParticipants>
            <div class="text-sm text-gray-600">Участников пока нет</div>
          </ng-template>
        </div>
        <!-- Кнопка участия -->
        <div *ngIf="event.isPublic" class="flex justify-center">
          <ng-container *ngIf="event.capacity && event.participantCount >= event.capacity && !isParticipating; else joinBtn">
            <button class="btn bg-gray-400 cursor-not-allowed" disabled>Заполнено</button>
          </ng-container>
          <ng-template #joinBtn>
            <button (click)="toggleParticipation()" 
                    class="btn" 
                    [class.bg-red-600]="isParticipating"
                    [disabled]="loading">
              {{ isParticipating ? 'Отказаться от участия' : 'Участвовать' }}
            </button>
          </ng-template>
        </div>
      </div>

      <div *ngIf="error" class="text-red-600">
        {{error}}
      </div>
    </div>
    <!-- Confirm dialog -->
    <app-confirm-dialog [show]="showConfirm" title="Удалить мероприятие" message="Вы уверены? Это действие нельзя отменить." (confirmed)="onConfirmedDelete()" (cancelled)="showConfirm=false"></app-confirm-dialog>
  `
})
export class EventDetailsComponent implements OnInit {
  event$ = new BehaviorSubject<EventDetailsDto | null>(null);
  isEditing = false;
  loading = false;
  saving = false;
  error = '';
  canEdit = false; // TODO: Check if user is organizer
  isParticipating = false; // TODO: Check via API
  showConfirm = false;

  form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl(''),
    dateTime: new FormControl('', [Validators.required]),
    location: new FormControl('', [Validators.required]),
    capacity: new FormControl<number|null>(null),
    isPublic: new FormControl(true)
  });

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.loading = true;
    this.api.getEvent(id).subscribe({
        next: (event) => {
          this.event$.next(event as EventDetailsDto);
          if (this.isEditing && event) {
            const values = {
              ...event,
              dateTime: new Date(event.dateTime).toISOString().slice(0, 16)
            };
            this.form.patchValue(values);
          }
        this.loading = false;
      },
      error: () => { this.error = 'Не удалось загрузить мероприятие'; this.loading = false; }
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

  toggleEdit() {
    this.isEditing = !this.isEditing;
      if (this.isEditing && this.event$.value) {
      this.form.patchValue({
          ...this.event$.value,
          dateTime: new Date(this.event$.value.dateTime).toISOString().slice(0, 16)
      });
    }
  }

  save() {
  if (this.form.invalid || this.saving || !this.event$.value) return;
    
    this.saving = true;
    this.error = '';

  this.api.updateEvent(this.event$.value.id, this.form.value as any).subscribe({
      next: event => {
    this.event$.next(event);
        this.isEditing = false;
        this.saving = false;
      },
      error: () => {
        this.error = 'Не удалось обновить мероприятие';
        this.saving = false;
      }
    });
  }

  deleteEvent() {
    if (!this.event$.value) return;
    this.showConfirm = true;
  }

  onConfirmedDelete() {
    if (!this.event$.value) return;
    this.api.deleteEvent(this.event$.value.id).subscribe({
      next: () => this.router.navigate(['/my']),
      error: () => this.error = 'Не удалось удалить мероприятие'
    });
  }

  toggleParticipation() {
    if (this.loading || !this.event$.value) return;
    // Prevent join if event is full
    if (this.event$.value.capacity && this.event$.value.participantCount >= this.event$.value.capacity && !this.isParticipating) {
      this.error = 'Мероприятие заполнено';
      return;
    }

    this.loading = true;
    const action = this.isParticipating
      ? this.api.leave(this.event$.value.id)
      : this.api.join(this.event$.value.id);

    action.subscribe({
      next: () => {
        this.isParticipating = !this.isParticipating;
        const currentEvent = this.event$.value;
        if (currentEvent) {
          this.event$.next({
            ...currentEvent,
            participantCount: currentEvent.participantCount + (this.isParticipating ? 1 : -1)
          });
        }
      },
      error: () => this.error = 'Не удалось изменить участие',
      complete: () => this.loading = false
    });
  }
}