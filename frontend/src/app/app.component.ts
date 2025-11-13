import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
  <nav class="bg-white shadow">
    <div class="container py-3 flex gap-4">
      <a routerLink="/" class="font-semibold">Events</a>
      <a routerLink="/create">Create Event</a>
      <a routerLink="/my">My Events</a>
      <a routerLink="/assistant">Assistant</a>
      <span class="ml-auto"><a routerLink="/login">Login</a></span>
    </div>
  </nav>
  <main class="container py-6">
    <router-outlet></router-outlet>
  </main>
  `
})
export class AppComponent { }
