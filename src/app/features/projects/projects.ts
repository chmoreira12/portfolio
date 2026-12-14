import { Component, input } from '@angular/core';
import type { PersonalProject } from '../../models/portfolio';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly projects = input.required<PersonalProject[]>();
}
