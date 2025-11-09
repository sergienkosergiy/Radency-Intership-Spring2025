import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { EventsListComponent } from './events-list.component';
import { ApiService } from '../../shared/api.service';
import { EventListItemDto } from '../../shared/models';

describe('EventsListComponent', () => {
  let component: EventsListComponent;
  let fixture: ComponentFixture<EventsListComponent>;
  const apiService = jasmine.createSpyObj<ApiService>('ApiService', ['getPublicEvents', 'getParticipatingEvents', 'join', 'leave']);

  const mockEvents = {
    items: [{
      id: '1',
      title: 'Test Event 1',
      description: 'Test Description',
      location: 'Test Location',
      dateTime: '2025-11-03T15:00:00',
      participantCount: 5,
      capacity: 10,
      isPublic: true,
      category: 'Test Category',
      organizerId: 'user-1'
    }],
    total: 1,
    page: 1,
    pageSize: 10
  };

  beforeEach(async () => {
    apiService.getPublicEvents.and.returnValue(of(mockEvents));
    apiService.getParticipatingEvents.and.returnValue(of([]));
    apiService.join.and.returnValue(of({}));
    apiService.leave.and.returnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, EventsListComponent],
      providers: [
        { provide: ApiService, useValue: apiService }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display full label for event capacity', () => {
    const eventCard = fixture.nativeElement.querySelector('.card');
    const participantsText = eventCard.querySelector('.text-gray-600 p:last-child').textContent;
    expect(participantsText).toContain('Участников: 5/10');
  });

  it('should update participant count when joining event', () => {
    component.toggleParticipation(mockEvents[0]);
    fixture.detectChanges();

    const currentEvents = component.events$.value;
    expect(currentEvents[0].participantCount).toBe(6);
  });

  it('should show infinity symbol for events without capacity', () => {
    const eventWithoutCapacity: EventListItemDto = {
      ...mockEvents[0],
      capacity: null
    };
    component.events$.next([eventWithoutCapacity]);
    fixture.detectChanges();

    const participantsText = fixture.nativeElement.querySelector('.text-gray-600 p:last-child').textContent;
    expect(participantsText).toContain('Участников: 5/∞');
  });

  it('should disable join button when event is full', () => {
    const fullEvent: EventListItemDto = {
      ...mockEvents[0],
      participantCount: 10,
      capacity: 10
    };
    component.events$.next([fullEvent]);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button');
    expect(button.disabled).toBeTrue();
    expect(button.textContent.trim()).toBe('Заполнено');
  });
});