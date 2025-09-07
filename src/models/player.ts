export interface Player {
  /** Player Id */
  id: number;

  /** Name */
  name: string;

  /** Team */
  team?: string;

  /** Player's specialization. for a moba would be role, for an rts would be a faction, for basketball would be position  */
  specialty?: string;

  /** Player's nationality or entry point */
  origin?: string;

  /** Matchmaking rating used to calculate seed placement.*/
  mmr?: number;

  /** Ids of the Groups the Player is currently in. */
  currentGroups: number[];
}
