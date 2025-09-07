import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation',
  imports: [RouterModule],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
})
export class NavigationComponent {
  readonly navArr = [
    {
      title: 'Bracket',
      link: '/Bracket',
    },
    {
      title: 'Players',
      link: '/Players',
    },
  ];
}
