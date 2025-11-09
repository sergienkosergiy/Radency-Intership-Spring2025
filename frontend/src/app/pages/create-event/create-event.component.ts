import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="p-6">
      <h2 class="text-xl font-bold mb-4">Create Event (placeholder)</h2>
      <p>This is a placeholder for the create event component.</p>
    </div>
  `
})
export class CreateEventComponent {}
