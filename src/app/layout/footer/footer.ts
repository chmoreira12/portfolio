import { Component } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { portfolio } from '../../data/portfolio';

@Component({
  selector: 'app-footer',
  imports: [LucideArrowUp],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly name = portfolio.profile.shortName;
}
