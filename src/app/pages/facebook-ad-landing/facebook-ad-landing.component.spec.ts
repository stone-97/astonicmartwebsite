import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacebookAdLandingComponent } from './facebook-ad-landing.component';

describe('FacebookAdLandingComponent', () => {
  let component: FacebookAdLandingComponent;
  let fixture: ComponentFixture<FacebookAdLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FacebookAdLandingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacebookAdLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
