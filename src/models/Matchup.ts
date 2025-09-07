import { Player } from './player';

export interface Matchup {
  /** Id for a given matchup within a bracket */
  id: number;

  /** Bracket id this matchup was created for */
  parentBracket: number;

  /** Players in this matchup */
  players: Player[];

  /** Id of player who won the matchup */
  winner?: number;

  /** What round is this matchup played on? */
  round: number;

  /** What matchups seed into this one? */
  previousMatchupIds?: number[];

  /** What matchup comes next? */
  nextMatchupId?: number;
}
