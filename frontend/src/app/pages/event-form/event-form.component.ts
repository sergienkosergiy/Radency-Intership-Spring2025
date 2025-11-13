import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, EventCreate } from '../../shared/api.service';

@Component({
	selector: 'app-event-form',
	standalone: true,
	imports: [CommonModule, FormsModule],
	template: `
		<section class="max-w-lg">
			<h2 class="text-xl font-semibold mb-4">Create Event</h2>
			<form (ngSubmit)="submit()">
				<label class="block">Title
					<input class="input" [(ngModel)]="model.title" name="title" required />
				</label>
				<label class="block">Date & time
					<input class="input" type="datetime-local" [(ngModel)]="model.dateTime" name="dateTime" required />
				</label>
				<label class="block">Location
					<input class="input" [(ngModel)]="model.location" name="location" />
				</label>
				<label class="block">Public
					<input type="checkbox" [(ngModel)]="model.isPublic" name="isPublic" />
				</label>

				<div class="mt-3">
					<h4 class="font-medium">Tags (max 5)</h4>
					<div *ngFor="let t of tags">
						<label class="inline-flex items-center gap-2">
							<input type="checkbox" [value]="t" (change)="onTagToggle(t, $event.target.checked)" [checked]="model.tags?.includes(t)" />
							<span class="text-sm">{{t}}</span>
						</label>
					</div>
					<div class="text-sm text-red-600" *ngIf="tagError">{{tagError}}</div>
				</div>

				<div class="mt-4">
					<button class="btn" type="submit" [disabled]="submitting">Create</button>
					<button class="btn bg-gray-200 ml-2" type="button" (click)="cancel()">Cancel</button>
				</div>
			</form>
		</section>
	`
})
export class EventFormComponent implements OnInit {
	tags: string[] = [];
	model: EventCreate = { title: '', description: '', dateTime: '', location: '', isPublic: true, tags: [] };
	tagError = '';
	submitting = false;

	constructor(private api: ApiService, private router: Router) {}

	ngOnInit(): void { this.api.getTags().subscribe(t => this.tags = t); }

	onTagToggle(tag: string, checked: boolean) {
		if (!this.model.tags) this.model.tags = [];
		if (checked) {
			if (this.model.tags.length >= 5) { this.tagError = 'You can select up to 5 tags.'; return; }
			this.model.tags.push(tag);
			this.tagError = '';
		} else {
			this.model.tags = this.model.tags.filter(x => x !== tag);
			this.tagError = '';
		}
	}

	submit() {
		if (this.model.tags && this.model.tags.length > 5) { this.tagError = 'You can select up to 5 tags.'; return; }
		this.submitting = true;
		this.api.createEvent(this.model).subscribe({ next: () => { this.submitting = false; this.router.navigate(['/']); }, error: () => this.submitting = false });
	}

	cancel() { this.router.navigate(['/']); }
}

