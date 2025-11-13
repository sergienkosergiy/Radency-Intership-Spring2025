import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService, EventItem } from '../../shared/api.service';

@Component({
	selector: 'app-event-details',
	standalone: true,
	imports: [CommonModule, RouterLink],
	template: `
		<div *ngIf="!event">Loading...</div>
		<div *ngIf="event">
			<h2 class="text-2xl font-bold">{{event.title}}</h2>
			<div class="text-sm text-gray-600">{{event.dateTime | date:'fullDate'}}</div>
			<div class="mt-2">{{event.description}}</div>
			<div class="mt-3">
				<strong>Location:</strong> {{event.location}}
			</div>
			<div class="mt-3 flex gap-2">
				<span *ngFor="let tag of event.tags" class="px-2 py-1 bg-gray-100 rounded">{{tag}}</span>
			</div>
			<div class="mt-4"><a routerLink="/" class="text-blue-600">Back</a></div>
		</div>
	`
})
export class EventDetailsComponent implements OnInit {
	event: EventItem | null = null;
	constructor(private route: ActivatedRoute, private api: ApiService) {}
	ngOnInit(): void {
		const id = this.route.snapshot.paramMap.get('id');
		if (id) this.api.getEvent(id).subscribe(e => this.event = e as EventItem);
	}
}

