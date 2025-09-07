import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';
import { Bracket } from '../models/Bracket';
import { Matchup } from '../models/Matchup';
import { HttpClient } from '@angular/common/http';
import { MOCK_BRACKETS } from '../mocks/mock-bracket-service';

@Injectable({
  providedIn: 'root',
})
export class BracketsService {
  /** Active bracket id */
  currentBracketId$ = new BehaviorSubject<number | null>(null);

  /** current bracket */
  currentBracket$ = new BehaviorSubject<Bracket | null>(null);

  /** Active bracket matchups */
  currentBracketMatchups$ = new BehaviorSubject<Matchup[]>([]);

  constructor() {}

  /** Get bracket based on id. */
  getBracketFromId(id: number): Observable<Bracket | null> {
    const mockBrackets = MOCK_BRACKETS;
    const selectedBracket = mockBrackets.find((bracket) => bracket.id === id);
    // TODO: proper error handling
    if (!selectedBracket) {
      return of(null).pipe(delay(1000));
    }
    return of(selectedBracket).pipe(delay(1000));
  }

  /** update bracket to reflect a selected winner in a matchup */
  updateMatchupWinner(matchupId: number, playerId: number): void {
    if (this.currentBracket$.value) {
      let modifiedBracket = structuredClone(this.currentBracket$.value);

      const finishedMatchupIndex = modifiedBracket.matchups.findIndex(
        (matchup) => matchup.id === matchupId
      );
      modifiedBracket.matchups[finishedMatchupIndex].winner = playerId;

      //move player to next matchup
      if (modifiedBracket.matchups[finishedMatchupIndex].nextMatchupId) {
        let winner = modifiedBracket.matchups[finishedMatchupIndex].players.find(
          (player) => player.id === playerId
        );
        if (winner) {
          let childMatchupIndex = modifiedBracket.matchups.findIndex(
            (matchup) => matchup.id === modifiedBracket.matchups[finishedMatchupIndex].nextMatchupId
          );
          // if player is not already in the child matchup
          if (
            modifiedBracket.matchups[childMatchupIndex].players.findIndex(
              (player) => player.id === playerId
            ) === -1
          ) {
            modifiedBracket.matchups[childMatchupIndex].players.push(winner);
          }
        }
      }

      this.currentBracket$.next(modifiedBracket);
    }
  }
}
