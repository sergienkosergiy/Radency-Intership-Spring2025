import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';
import { EventItem } from '../../shared/api.service';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <section class="space-y-6">
      <header class="flex justify-between items-center">
        <h1 class="text-2xl font-bold">Events</h1>
        <div class="flex items-center gap-2">
          <a routerLink="/analytics" class="btn">Analytics</a>
          <a routerLink="/create" class="btn">Create Event</a>
        </div>
      </header>

      <div class="flex gap-4 items-start">
        <div class="w-64">
          <h3 class="font-medium mb-2">Filter by tags</h3>
          <div *ngFor="let t of tags">
            <label class="flex items-center gap-2">
              <input type="checkbox" [value]="t" (change)="onTagToggle(t, $event.target.checked)" />
              <span class="text-sm">{{t}}</span>
            </label>
          </div>
          <div class="mt-2">
            <button class="btn" (click)="applyFilter()">Apply</button>
            <button class="btn bg-gray-200 ml-2" (click)="clearFilter()">Clear</button>
          </div>
        </div>

        <div class="flex-1">
          <div *ngIf="loading">Loading...</div>
          <div *ngIf="!loading && events.length === 0">
            <div class="text-center text-gray-600 py-8">No events match the selected tags.</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div *ngFor="let event of events" class="card">
              <h3 class="font-semibold">{{event.title}}</h3>
              <div class="text-sm text-gray-600">{{event.dateTime | date:'medium'}}</div>
              <div class="mt-2 text-sm">{{event.location}}</div>
              <div class="mt-2 flex gap-1"> 
                <span *ngFor="let tag of event.tags" class="px-2 py-1 bg-gray-100 rounded text-sm">{{tag}}</span>
              </div>
              <div class="mt-3">
                <a [routerLink]="['/events', event.id]" class="text-blue-600">Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class EventsListComponent implements OnInit {
  tags: string[] = [];
  selectedTags = new Set<string>();
  events: EventItem[] = [];
  loading = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadTags();
    this.loadEvents();
  }

  loadTags() {
    this.api.getTags().subscribe(t => this.tags = t);
  }

  loadEvents() {
    this.loading = true;
    const tags = Array.from(this.selectedTags);
  this.api.getPublicEvents(tags).subscribe({ next: (ev: any) => { this.events = ev as EventItem[]; this.loading = false; }, error: () => this.loading = false });
  }

  onTagToggle(tag: string, checked: boolean) {
    if (checked) this.selectedTags.add(tag); else this.selectedTags.delete(tag);
  }

  applyFilter() { this.loadEvents(); }
  clearFilter() { this.selectedTags.clear(); this.loadEvents(); }
}
