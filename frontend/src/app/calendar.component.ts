import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import { ApiService, EventItem } from './shared/api.service';
import { LoadingSpinnerComponent } from './shared/components/loading-spinner.component';
import { ErrorMessageComponent } from './shared/components/error-message.component';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, DragDropModule, FormsModule, LoadingSpinnerComponent, ErrorMessageComponent],
  template: `
  <div class="space-y-4">
    <!-- Фильтры и категории -->
    <div class="flex gap-4 items-center">
      <select [(ngModel)]="selectedCategory" 
              (ngModelChange)="filterEvents()"
              class="input max-w-[200px]">
        <option value="">Все категории</option>
        <option *ngFor="let cat of categories" [value]="cat">{{cat}}</option>
      </select>

      <div class="ml-auto space-x-2">
        <button (click)="prevMonth()" class="btn">❮</button>
        <span class="inline-block min-w-[180px] text-center">
          {{formatMonth(currentDate)}}
        </span>
        <button (click)="nextMonth()" class="btn">❯</button>
      </div>
    </div>

    <!-- Календарь -->
    <div class="w-full overflow-x-auto">
      <!-- Дни недели -->
      <div class="grid grid-cols-7 gap-2 text-sm">
        <div class="text-center font-medium">Пн</div>
        <div class="text-center font-medium">Вт</div>
        <div class="text-center font-medium">Ср</div>
        <div class="text-center font-medium">Чт</div>
        <div class="text-center font-medium">Пт</div>
        <div class="text-center font-medium">Сб</div>
        <div class="text-center font-medium">Вс</div>
      </div>

      <!-- Сетка дней -->
      <div class="grid grid-cols-7 gap-2 mt-2" cdkDropListGroup>
        <ng-container *ngFor="let cell of calendarCells">
          <div class="p-2 border rounded bg-white min-h-[100px]"
               [class.bg-gray-50]="!cell.day"
               [class.border-blue-300]="isToday(cell.day)"
               cdkDropList
               [cdkDropListData]="cell"
               (cdkDropListDropped)="onEventDrop($event)">
            
            <!-- Дата -->
            <div class="flex justify-between items-center mb-2">
              <span class="text-xs" [class.font-bold]="isToday(cell.day)">
                {{cell.day || ''}}
              </span>
              <span *ngIf="cell.events.length" 
                    class="text-xs text-gray-500">
                {{cell.events.length}}
              </span>
            </div>

            <!-- События -->
            <div *ngFor="let event of filterEventsByCategory(cell.events)"
                 cdkDrag
                 [cdkDragDisabled]="!canEditEvent(event)"
                 class="mt-1 text-xs rounded px-1.5 py-1 cursor-pointer relative group"
                 [class.bg-blue-50]="!event.category"
                 [class.text-blue-800]="!event.category"
                 [ngStyle]="getCategoryStyle(event.category)"
                 [title]="getEventTooltip(event)">
              
              <!-- Заголовок -->
              <div class="flex items-center gap-1">
                <span class="truncate flex-1">{{event.title}}</span>
                <span *ngIf="canEditEvent(event)" 
                      class="opacity-0 group-hover:opacity-100 cursor-move">
                  ⋮
                </span>
              </div>

              <!-- Время -->
              <div class="text-[10px] opacity-75">
                {{formatEventTime(event.dateTime)}}
              </div>
            </div>
          </div>
        </ng-container>
      </div>
    </div>

    <!-- Индикатор загрузки -->
    <app-loading-spinner *ngIf="loading"></app-loading-spinner>

    <!-- Ошибки -->
    <app-error-message *ngIf="error" 
                      [message]="error"
                      [retryAction]="loadEvents.bind(this)">
    </app-error-message>
  </div>
  `,
  styles: [`
    .cdk-drag-placeholder {
      opacity: 0.3;
    }
    .cdk-drag-preview {
      @apply shadow-lg rounded px-1.5 py-1 text-xs;
    }
    .cdk-drag-animating {
      transition: transform 250ms;
    }
  `]
})
export class CalendarComponent implements OnInit {
  @Input() editable = false; // Разрешено ли перетаскивание (для организатора)
  
  calendarCells: { day: number; events: EventItem[] }[] = [];
  categories: string[] = [];
  selectedCategory = '';
  currentDate = new Date();
  loading = false;
  error = '';

  private categoryColors = [
    { bg: 'bg-pink-50', text: 'text-pink-800' },
    { bg: 'bg-purple-50', text: 'text-purple-800' },
    { bg: 'bg-indigo-50', text: 'text-indigo-800' },
    { bg: 'bg-green-50', text: 'text-green-800' },
    { bg: 'bg-yellow-50', text: 'text-yellow-800' }
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
    this.buildCalendar();
  }

  private buildCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const first = new Date(year, month, 1);
    const startWeekday = (first.getDay() + 6) % 7; // make Monday=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    this.calendarCells = [];
    
    // Initialize empty cells including leading blanks
    for (let i = 0; i < startWeekday; i++) {
      this.calendarCells.push({ day: 0, events: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      this.calendarCells.push({ day: d, events: [] });
    }

    this.loadEvents();
  }

  loadCategories() {
    this.api.getCategories().subscribe({
      next: cats => this.categories = cats,
      error: () => this.error = 'Не удалось загрузить категории'
    });
  }

  loadEvents() {
    this.loading = true;
    this.error = '';

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    this.api.getPublicEvents({
      from: new Date(year, month, 1).toISOString(),
      to: new Date(year, month + 1, 0).toISOString(),
      category: this.selectedCategory
    }).subscribe({
      next: (response: any) => {
        // Support both paged response { items: EventItem[] } and plain EventItem[]
        const items = Array.isArray(response) ? response : response.items || [];
        this.mapEventsToCells(items);
        this.loading = false;
      },
      error: () => {
        this.error = 'Не удалось загрузить мероприятия';
        this.loading = false;
      }
    });
  }

  private mapEventsToCells(events: EventItem[]) {
    // Сбросить события
    this.calendarCells.forEach(cell => cell.events = []);

    // Распределить по дням
    for (const event of events) {
      const dt = new Date(event.dateTime);
      const day = dt.getDate();
      const idx = this.calendarCells.findIndex(c => c.day === day);
      if (idx >= 0) this.calendarCells[idx].events.push(event);
    }
  }

  onEventDrop(event: CdkDragDrop<any>) {
    if (!this.editable) return;

    const prevDate = new Date(event.item.data.dateTime);
    const targetCell = event.container.data;
    
    if (!targetCell.day) return; // Нельзя бросить на пустую ячейку

    // Создаем новую дату, сохраняя время
    const newDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth(),
      targetCell.day,
      prevDate.getHours(),
      prevDate.getMinutes()
    );

    // Обновляем через API
    this.api.updateEvent(event.item.data.id, {
      ...event.item.data,
      dateTime: newDate.toISOString()
    }).subscribe({
      next: () => this.loadEvents(),
      error: () => this.error = 'Не удалось обновить дату'
    });
  }

  prevMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1
    );
    this.buildCalendar();
  }

  nextMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1
    );
    this.buildCalendar();
  }

  formatMonth(date: Date) {
    return date.toLocaleString('ru', { month: 'long', year: 'numeric' });
  }

  formatEventTime(date: string) {
    return new Date(date).toLocaleString('ru', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getEventTooltip(event: EventItem): string {
    return `${event.title}
Время: ${this.formatEventTime(event.dateTime)}
Место: ${event.location}
Участников: ${event.participantCount}/${event.capacity || '∞'}`;
  }

  filterEvents() {
    this.loadEvents();
  }

  filterEventsByCategory(events: EventItem[]): EventItem[] {
    if (!this.selectedCategory) return events;
    return events.filter(e => e.category === this.selectedCategory);
  }

  getCategoryStyle(category?: string) {
    if (!category) return {};
    
    const index = this.categories.indexOf(category) % this.categoryColors.length;
    const color = this.categoryColors[index];
    
    return {
      backgroundColor: `var(--${color.bg})`,
      color: `var(--${color.text})`
    };
  }

  isToday(day: number): boolean {
    if (!day) return false;
    const now = new Date();
    return day === now.getDate() &&
           this.currentDate.getMonth() === now.getMonth() &&
           this.currentDate.getFullYear() === now.getFullYear();
  }

  canEditEvent(event: EventItem): boolean {
    return this.editable && event.organizerId === 'current-user-id'; // TODO: Get real user ID
  }
}
