import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/api.service';

@Component({
	selector: 'app-my-events',
	standalone: true,
	imports: [CommonModule],
	template: `
		<h2 class="text-xl font-semibold mb-4">My Events</h2>
		<div *ngIf="events.length===0" class="text-gray-600">You have no events.</div>
		<ul>
			<li *ngFor="let e of events">{{e.title}} — {{e.dateTime | date:'short'}}</li>
		</ul>
	`
})
export class MyEventsComponent implements OnInit {
	events: any[] = [];
	constructor(private api: ApiService) {}
	ngOnInit(): void { this.api.myEvents().subscribe(e => this.events = e as any[]); }
}

