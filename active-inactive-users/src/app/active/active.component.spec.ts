import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveComponent } from './active.component';
import { UsersService } from '../users.service';

describe('ActiveComponent', () => {
  let component: ActiveComponent;
  let fixture: ComponentFixture<ActiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveComponent],
      providers: [
        { provide: UsersService, useValue: { activeUsers: [], setToInActive: () => {} } }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ActiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
