import { Component, Input } from '@angular/core';
import { Matchup } from '../../models/Matchup';
import { BracketsService } from '../bracket.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bracket-matchup[matchup]',
  imports: [CommonModule],
  templateUrl: './bracket-matchup.component.html',
  styleUrl: './bracket-matchup.component.css',
})
export class BracketMatchupComponent {
  @Input() matchup!: Matchup;

  constructor(private bracketsService: BracketsService) {}

  handlePlayerClick(playerId: number): void {
    if (this.matchup && !this.matchup.winner && this.matchup.players.length > 1) {
      this.bracketsService.updateMatchupWinner(this.matchup.id, playerId);
    }
  }
}
