import { TestBed } from '@angular/core/testing';

import { UsersService } from './users.service';
import { CounterService } from './counter.service';

describe('UsersService', () => {
  let service: UsersService;
  let counterServiceSpy: jasmine.SpyObj<CounterService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('CounterService', ['incrementInActiveToActive', 'incrementActiveToInActive']);
    TestBed.configureTestingModule({
      providers: [
        UsersService,
        { provide: CounterService, useValue: spy }
      ]
    });
    service = TestBed.inject(UsersService);
    counterServiceSpy = TestBed.inject(CounterService) as jasmine.SpyObj<CounterService>;
    service.counterService = counterServiceSpy;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set to active when id is valid', () => {
    const initialInactiveLength = service.inactiveUsers.length;
    const initialActiveLength = service.activeUsers.length;
    service.setToActive(0);
    expect(service.inactiveUsers.length).toBe(initialInactiveLength - 1);
    expect(service.activeUsers.length).toBe(initialActiveLength + 1);
    expect(counterServiceSpy.incrementInActiveToActive).toHaveBeenCalled();
  });

  it('should not set to active when id is out of bounds', () => {
    const initialInactiveLength = service.inactiveUsers.length;
    const initialActiveLength = service.activeUsers.length;
    service.setToActive(-1);
    service.setToActive(100);
    expect(service.inactiveUsers.length).toBe(initialInactiveLength);
    expect(service.activeUsers.length).toBe(initialActiveLength);
    expect(counterServiceSpy.incrementInActiveToActive).not.toHaveBeenCalled();
  });

  it('should set to inactive when id is valid', () => {
    const initialInactiveLength = service.inactiveUsers.length;
    const initialActiveLength = service.activeUsers.length;
    service.setToInActive(0);
    expect(service.inactiveUsers.length).toBe(initialInactiveLength + 1);
    expect(service.activeUsers.length).toBe(initialActiveLength - 1);
    expect(counterServiceSpy.incrementActiveToInActive).toHaveBeenCalled();
  });

  it('should not set to inactive when id is out of bounds', () => {
    const initialInactiveLength = service.inactiveUsers.length;
    const initialActiveLength = service.activeUsers.length;
    service.setToInActive(-1);
    service.setToInActive(100);
    expect(service.inactiveUsers.length).toBe(initialInactiveLength);
    expect(service.activeUsers.length).toBe(initialActiveLength);
    expect(counterServiceSpy.incrementActiveToInActive).not.toHaveBeenCalled();
  });
});
