import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  location: string;
  capacity?: number | null;
  isPublic: boolean;
  organizerId: string;
  participantCount: number;
  tags?: string[];
}

export interface EventCreate { title: string; description: string; dateTime: string; location: string; capacity?: number|null; isPublic: boolean; tags?: string[] }

@Injectable({providedIn:'root'})
export class ApiService {
  private http = inject(HttpClient);
  private base = '/api';

  // Auth
  login(email: string, password: string) {
    return this.http.post<{accessToken:string, refreshToken:string}>(`${this.base}/auth/login`, { email, password });
  }
  register(email: string, password: string, fullName: string) {
    return this.http.post<{accessToken:string, refreshToken:string}>(`${this.base}/auth/register`, { email, password, fullName });
  }

  // Events
  getPublicEvents(tags?: string[]) {
    const params = tags && tags.length ? { params: { tags: tags } } : {} as any;
    return this.http.get<EventItem[]>(`${this.base}/events`, params);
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
  join(id: string) { return this.http.post(`${this.base}/events/${id}/join`, {}); }
  leave(id: string) { return this.http.post(`${this.base}/events/${id}/leave`, {}); }

  myEvents(month?: number, year?: number) {
    const params = new URLSearchParams();
    if (month && year) { params.set('month', String(month)); params.set('year', String(year)); }
    return this.http.get<{id:string,title:string,dateTime:string}[]>(`${this.base}/users/me/events${params.toString()?`?${params}`:''}`);
  }

  // Tags
  getTags() { return this.http.get<string[]>(`${this.base}/tags`); }
}
