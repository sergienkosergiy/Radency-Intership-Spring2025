import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes, withInMemoryScrolling } from '@angular/router';
import { AppComponent } from './app/app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/shared/auth.interceptor';
import { LoginComponent } from './app/pages/login/login.component';
import { EventsListComponent } from './app/pages/events-list/events-list.component';
import { EventDetailsComponent } from './app/pages/event-details/event-details.component';
import { CreateEventComponent } from './app/pages/create-event/create-event.component';
import { MyEventsComponent } from './app/pages/my-events/my-events.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: EventsListComponent },
  { path: 'events/:id', component: EventDetailsComponent },
  { path: 'create', component: CreateEventComponent },
  { path: 'my', component: MyEventsComponent },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration: 'enabled'})),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
});
