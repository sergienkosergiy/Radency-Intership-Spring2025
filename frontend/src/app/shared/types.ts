import { EventItem } from './api.service';

// Тип для детального представления события
export interface EventDetailsDto extends EventItem {
    participants?: Array<{ fullName: string }>;
    organizer?: string; // Имя организатора
}

// Тип для списка событий (упрощенный вид)
export type EventListItemDto = Pick<EventItem, 'id' | 'title' | 'location' | 'dateTime' | 'participantCount' | 'capacity' | 'isPublic' | 'category'>;