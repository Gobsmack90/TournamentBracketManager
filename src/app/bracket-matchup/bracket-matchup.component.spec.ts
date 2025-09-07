import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BracketMatchupComponent } from './bracket-matchup.component';

describe('BracketMatchupComponent', () => {
  let component: BracketMatchupComponent;
  let fixture: ComponentFixture<BracketMatchupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BracketMatchupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BracketMatchupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
