import { Component, input } from '@angular/core';
import type { Profile } from '../../models/portfolio';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly profile = input.required<Profile>();
}
