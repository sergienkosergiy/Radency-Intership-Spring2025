import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CalendarComponent } from './calendar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, CalendarComponent],
  template: `
  <div class="min-h-screen flex flex-col">
    <nav class="bg-white shadow">
      <div class="container py-3 flex gap-4 items-center">
        <a routerLink="/" class="font-semibold hover:text-blue-600 cursor-pointer">Events</a>
        <a routerLink="/create" class="hover:text-blue-600 cursor-pointer">Create Event</a>
        <a routerLink="/my" class="hover:text-blue-600 cursor-pointer">My Events</a>
        <span class="ml-auto"><a routerLink="/login" class="hover:text-blue-600 cursor-pointer">Login</a></span>
      </div>
    </nav>
    
    <main class="container py-6 flex-grow">
      <router-outlet></router-outlet>
    </main>
  </div>
  `
})
export class AppComponent { }
