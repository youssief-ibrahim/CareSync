import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-about',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  goals = [
    { name: 'mission', icon: 'fa-bullseye' },
    { name: 'vision', icon: 'fa-eye' }
  ];

  values = [
    { name: 'care', icon: 'fa-hand-holding-heart' },
    { name: 'excellence', icon: 'fa-award' },
    { name: 'integrity', icon: 'fa-shield-heart' },
    { name: 'innovation', icon: 'fa-lightbulb' },
    { name: 'teamwork', icon: 'fa-people-group' },
    { name: 'safety', icon: 'fa-user-shield' }
  ];
}