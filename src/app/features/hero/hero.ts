import { Component, input } from '@angular/core';
import { LucideArrowDown, LucideMapPin } from '@lucide/angular';
import type { Profile } from '../../models/portfolio';

@Component({
  selector: 'app-hero',
  imports: [LucideArrowDown, LucideMapPin],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly profile = input.required<Profile>();
}
