import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PlayerListComponent } from './player-list/player-list.component';
import { PlayerComponent } from './player/player.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { BracketComponent } from './bracket/bracket.component';

export const routes: Routes = [
  { path: '', redirectTo: '/Home', pathMatch: 'full' },

  { path: 'Home', component: HomeComponent },
  { path: 'Bracket', component: BracketComponent },
  { path: 'Players', component: PlayerListComponent },
  { path: 'Players/:id', component: PlayerComponent },

  { path: '**', component: NotFoundComponent },
];
