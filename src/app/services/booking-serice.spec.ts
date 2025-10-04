import { TestBed } from '@angular/core/testing';

import { BookingSerice } from './booking-serice';

describe('BookingSerice', () => {
  let service: BookingSerice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookingSerice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
