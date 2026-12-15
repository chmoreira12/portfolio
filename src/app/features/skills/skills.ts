import { Component, computed, input, signal } from '@angular/core';
import type { SkillCategory } from '../../models/portfolio';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  readonly about = input.required<string>();
  readonly categories = input.required<SkillCategory[]>();
  protected readonly selectedId = signal('backend');
  protected readonly selected = computed(() =>
    this.categories().find(category => category.id === this.selectedId()) ?? this.categories()[0],
  );

  protected select(id: string): void {
    this.selectedId.set(id);
  }
}
