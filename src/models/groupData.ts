import { PlayerGroup } from './playerGroup';

export interface GroupData {
  /** Groups returned. */
  groups: PlayerGroup[];

  /** Number of groups returned */
  groupCount: number;
}
