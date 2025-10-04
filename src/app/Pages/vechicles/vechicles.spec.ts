import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vechicles } from './vechicles';

describe('Vechicles', () => {
  let component: Vechicles;
  let fixture: ComponentFixture<Vechicles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vechicles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vechicles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
