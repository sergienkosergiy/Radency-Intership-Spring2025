import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule], providers: [ApiService] });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch public events', () => {
    const mock = [{ id: '1', title: 'T', description: '', dateTime: new Date().toISOString(), location: '', capacity: null, isPublic: true, organizerId: 'o', participantCount: 0 }];
    service.getPublicEvents().subscribe(data => expect(data).toEqual(mock));
    const req = httpMock.expectOne('/api/events');
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });
});
