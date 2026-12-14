import { Component, input } from '@angular/core';
import type { Education, Experience as ExperienceItem, Portfolio } from '../../models/portfolio';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly experience = input.required<ExperienceItem[]>();
  readonly areas = input.required<Portfolio['professionalAreas']>();
  readonly education = input.required<Education[]>();
}
