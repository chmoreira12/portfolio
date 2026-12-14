import { Component } from '@angular/core';
import { portfolio } from '../../data/portfolio';
import { Hero } from '../../features/hero/hero';
import { About } from '../../features/about/about';
import { Skills } from '../../features/skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills],
  templateUrl: './home.html',
})
export class Home {
  protected readonly portfolio = portfolio;
}
