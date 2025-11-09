import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  location: string;
  capacity?: number|null;
  isPublic: boolean;
  organizerId: string;
  participantCount: number;
  category?: string;
}

export interface EventCreate {
  title: string;
  description: string;
  dateTime: string;
  location: string;
  capacity?: number|null;
  isPublic: boolean;
  category?: string;
}

export interface EventsResponse {
  items: EventItem[];
  total: number;
  page: number;
  pageSize: number;
}

export interface EventListItem {
  id: string;
  title: string;
  dateTime: string;
  category?: string;
}

@Injectable({providedIn:'root'})
export class ApiService {
  private http = inject(HttpClient);
  private base = '/api';

  // Auth
  login(email: string, password: string) {
    return this.http.post<{accessToken:string, refreshToken:string}>(
      `${this.base}/auth/login`,
      { email, password }
    );
  }

  register(email: string, password: string, fullName: string) {
    return this.http.post<{accessToken:string, refreshToken:string}>(
      `${this.base}/auth/register`,
      { email, password, fullName }
    );
  }

  refreshToken(token: string) {
    return this.http.post<{accessToken:string, refreshToken:string}>(
      `${this.base}/auth/refresh`,
      { refreshToken: token }
    );
  }

  // Events (public list)
  // If params provided, expects a paged response { items: EventItem[], ... }
  getPublicEvents(params?: { from?: string; to?: string; category?: string }) {
    let httpParams = new HttpParams();
    if (params?.from) httpParams = httpParams.set('from', params.from);
    if (params?.to) httpParams = httpParams.set('to', params.to);
    if (params?.category) httpParams = httpParams.set('category', params.category);

    return this.http.get<EventsResponse>(`${this.base}/events`, { params: httpParams });
  }

  getEvent(id: string) {
    return this.http.get<EventItem>(`${this.base}/events/${id}`);
  }

  createEvent(e: EventCreate) {
    return this.http.post<EventItem>(`${this.base}/events`, e);
  }

  updateEvent(id: string, e: EventCreate) {
    return this.http.patch<EventItem>(`${this.base}/events/${id}`, e);
  }

  deleteEvent(id: string) {
    return this.http.delete(`${this.base}/events/${id}`);
  }

  join(id: string) {
    return this.http.post(`${this.base}/events/${id}/join`, {});
  }

  leave(id: string) {
    return this.http.post(`${this.base}/events/${id}/leave`, {});
  }

  // Мои мероприятия с фильтрацией
  myEvents(params: { month?: number; year?: number; category?: string } = {}) {
    let httpParams = new HttpParams();
    
    if (params.month && params.year) {
      httpParams = httpParams
        .set('month', params.month.toString())
        .set('year', params.year.toString());
    }
    
    if (params.category) {
      httpParams = httpParams.set('category', params.category);
    }

    return this.http.get<EventListItem[]>(
      `${this.base}/users/me/events`,
      { params: httpParams }
    );
  }

  // Категории мероприятий
  getCategories() {
    return this.http.get<string[]>(`${this.base}/events/categories`);
  }

  // Получить список ID мероприятий, в которых я участвую
  getParticipatingEvents(): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/events/participating`);
  }
}
