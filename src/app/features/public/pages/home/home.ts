import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [RouterLink,TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  quickActions = [
  { title: 'book', icon: 'fa-calendar-check', path: '/doctors' },
  { title: 'doctors', icon: 'fa-user-doctor', path: '/doctors' },
  { title: 'departments', icon: 'fa-hospital', path: '/departments' },
  { title: 'contact', icon: 'fa-headset', path: '/contact' }
];
 aboutFeatures = ['doctors','technology','care','services'];

 departments = [
  { name: 'cardiology', icon: 'fa-heart-pulse' },
  { name: 'neurology', icon: 'fa-brain' },
  { name: 'orthopedics', icon: 'fa-bone' },
  { name: 'pediatrics', icon: 'fa-baby' },
  { name: 'ophthalmology', icon: 'fa-eye' },
  { name: 'dentistry', icon: 'fa-tooth' }
];
}
