import { afterNextRender, Component, computed, ElementRef, inject, Injector, input, signal, viewChild } from '@angular/core';
import type { SkillCategory } from '../../models/portfolio';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  host: { '(window:resize)': 'updateArrows()' },
})
export class Skills {
  readonly about = input.required<string>();
  readonly categories = input.required<SkillCategory[]>();
  protected readonly selectedId = signal('backend');
  protected readonly selected = computed(() =>
    this.categories().find(category => category.id === this.selectedId()) ?? this.categories()[0],
  );
  private readonly track = viewChild<ElementRef<HTMLUListElement>>('track');
  private readonly injector = inject(Injector);
  protected readonly canScrollBack = signal(false);
  protected readonly canScrollForward = signal(false);

  constructor() {
    afterNextRender(() => this.updateArrows());
  }

  protected select(id: string): void {
    const track = this.track()?.nativeElement;
    if (track) track.scrollLeft = 0;
    if (id === this.selectedId()) {
      this.updateArrows();
      return;
    }
    this.selectedId.set(id);
    this.canScrollBack.set(false);
    afterNextRender(() => {
      const current = this.track()?.nativeElement;
      if (current) current.scrollLeft = 0;
      this.updateArrows();
    }, { injector: this.injector });
  }

  protected move(direction: -1 | 1): void {
    const track = this.track()?.nativeElement;
    if (!track) return;
    const first = track.children.item(0) as HTMLElement | null;
    const second = track.children.item(1) as HTMLElement | null;
    const step = first && second ? Math.abs(second.offsetLeft - first.offsetLeft) : track.clientWidth;
    const distance = step || track.clientWidth;
    const left = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft + direction * distance));
    const reduced = track.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (typeof track.scrollTo === 'function') {
      track.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' });
    } else {
      track.scrollLeft = left;
    }
    this.updateArrows();
  }

  protected updateArrows(): void {
    const track = this.track()?.nativeElement;
    if (!track) {
      this.canScrollBack.set(false);
      this.canScrollForward.set(false);
      return;
    }
    this.canScrollBack.set(track.scrollLeft > 2);
    this.canScrollForward.set(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
  }
}
