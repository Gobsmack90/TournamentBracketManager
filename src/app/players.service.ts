import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';
import { Player } from '../models/player';
import { HttpClient } from '@angular/common/http';
import { GroupData } from '../models/groupData';
import { MOCK_GROUPS, MOCK_PLAYERS } from '../mocks/mock-player-service';
import { PlayerGroup } from '../models/playerGroup';

@Injectable({
  providedIn: 'root',
})
export class PlayersService {
  /** Stored groups */
  playerGroupsList$ = new BehaviorSubject<PlayerGroup[]>([]);

  /** List of players available in a group for making a bracket */
  currentPlayerList$ = new BehaviorSubject<Player[]>([]);

  constructor(private http: HttpClient) {}

  /** Get data of all groups. */
  getPlayerGroups(): Observable<GroupData> {
    return of(MOCK_GROUPS).pipe(delay(1000));
  }

  /** Get player based on id. */
  getPlayerFromId(id: number): Observable<Player | null> {
    const mockPlayers = MOCK_PLAYERS;
    const selectedPlayer = mockPlayers.find((player) => player.id === id);
    // TODO: proper error handling
    if (!selectedPlayer) {
      return of(null).pipe(delay(1000));
    }
    return of(selectedPlayer).pipe(delay(1000));
  }
}
