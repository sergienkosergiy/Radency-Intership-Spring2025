import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ApiService } from './shared/api.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
    <div>
      <label class="block text-sm font-medium">Название</label>
      <input formControlName="title" class="input" />
      <div *ngIf="form.controls.title.invalid && form.controls.title.touched" class="text-xs text-red-600">Введите название (мин 3 символа)</div>
    </div>

    <div>
      <label class="block text-sm font-medium">Описание</label>
      <textarea formControlName="description" class="input"></textarea>
    </div>

    <div>
      <label class="block text-sm font-medium">Дата и время</label>
      <input type="datetime-local" formControlName="dateTime" class="input" />
      <div *ngIf="form.controls.dateTime.invalid && form.controls.dateTime.touched" class="text-xs text-red-600">Укажите корректную дату</div>
    </div>

    <div class="flex gap-2">
      <button type="submit" class="btn" [disabled]="form.invalid">Сохранить</button>
    </div>
  </form>
  `
})
export class EventFormComponent {
  form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl(''),
    dateTime: new FormControl('', [Validators.required])
  });

  constructor(private api: ApiService) {}

  submit() {
    if (this.form.invalid) return;
    const payload = this.form.value;
    this.api.createEvent(payload as any).subscribe({ next: () => { /* ideally show toast */ }, error: () => { /* handle */ } });
  }
}
