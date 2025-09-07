import { Component, OnDestroy, OnInit } from '@angular/core';
import { BracketsService } from '../bracket.service';
import { first, Subject, takeUntil } from 'rxjs';
import { Bracket } from '../../models/Bracket';
import { Matchup } from '../../models/Matchup';
import { BracketMatchupComponent } from '../bracket-matchup/bracket-matchup.component';

@Component({
  selector: 'app-bracket',
  imports: [BracketMatchupComponent],
  templateUrl: './bracket.component.html',
  styleUrl: './bracket.component.css',
})
export class BracketComponent implements OnInit, OnDestroy {
  /** Observable for when the component is destroyed. */
  private destroyed$ = new Subject<void>();

  isLoading = true;

  bracket?: Bracket;

  arrangedRounds: Matchup[][] = [];

  //TODO replace with user defined dynamic default
  readonly defaultBracketId = 1;

  constructor(private bracketsService: BracketsService) {
    this.bracketsService.currentBracket$.pipe(takeUntil(this.destroyed$)).subscribe((bracket) => {
      if (bracket) {
        this.bracket = bracket;
        this.organizeCurrentBracket();
        console.log(this.arrangedRounds);
        this.isLoading = false;
      }
    });
  }

  ngOnInit(): void {
    if (!this.bracket) {
      this.bracketsService.currentBracketId$.next(this.defaultBracketId);
      this.setCurrentBracket();
    }
  }

  setCurrentBracket() {
    this.bracketsService
      .getBracketFromId(this.defaultBracketId)
      .pipe(first())
      .subscribe({
        next: (bracket) => {
          if (bracket) {
            this.bracketsService.currentBracket$.next(bracket);
          }
        },
      });
  }

  organizeCurrentBracket() {
    if (this.arrangedRounds.length > 0) {
      this.arrangedRounds = [];
    }
    if (this.bracket) {
      for (let i = 0; i < this.bracket.rounds; i++) {
        this.arrangedRounds.push([]);
      }

      this.bracket.matchups.forEach((matchup) => {
        for (let i = 1; i < this.arrangedRounds.length + 1; i++) {
          if (matchup.round === i) {
            this.arrangedRounds[i - 1].push(matchup);
          }
        }
      });
    }
  }

  /** Clean subscriptions. */
  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
