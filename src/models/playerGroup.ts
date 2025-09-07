import { GroupCategory } from './enums/group-category-enum';
import { Player } from './player';

export interface PlayerGroup {
  /** Id for the group of players retrieved*/
  id: number;

  /** Player Group name */
  name: string;

  /** Group specialization: the game or event that the group is organized for. */
  specialization?: string;

  /** specialization category: What type of specialization is this group for */
  category?: GroupCategory;

  /** Number of players in the group */
  playerCount: number;

  /** Ids of the Players in the Group */
  playerIds: number[];

  /** Ids of the active brackets in this group. */
  activeBracketIds: number[];

  /** Ids of the archived brackets in this group. */
  archivedBracketIds: number[];
}
