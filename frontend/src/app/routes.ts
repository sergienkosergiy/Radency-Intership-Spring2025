import { Routes } from '@angular/router';

// Auth guard
const authGuard = () => {
  const auth = localStorage.getItem('auth');
  if (!auth || !JSON.parse(auth).accessToken) {
    return '/login';
  }
  return true;
};

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/events-list/events-list.component')
      .then(m => m.EventsListComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/auth.component')
      .then(m => m.AuthComponent)
  },
  {
    path: 'my',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/my-events/my-events.component')
      .then(m => m.MyEventsComponent)
  },
  {
    path: 'events/:id',
    loadComponent: () => import('./pages/event-details/event-details.component')
      .then(m => m.EventDetailsComponent)
  },
  {
    path: 'create',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/event-form/event-form.component')
      .then(m => m.EventFormComponent)
  }
];