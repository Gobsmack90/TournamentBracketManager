import { Matchup } from './Matchup';

export interface Bracket {
  /** Bracket Id */
  id: number;

  /** Bracket Name */
  name: string;

  /** Group id this bracket was created for */
  parentGroup: number;

  /** Date created */
  createdOn: Date;

  /** Number of players in the bracket */
  playerCount: number;

  /** Ids of the players in the bracket */
  playerIds: number[];

  /** matchups */
  matchups: Matchup[];

  /** number of matchups that haven't been resolved yet. */
  incompleteMatchups: number;

  /** number of rounds needed in this bracket */
  rounds: number;

  /** Whether this bracket is finished */
  archived: boolean;
}
