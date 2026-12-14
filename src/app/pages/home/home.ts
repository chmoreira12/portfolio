import { Component } from '@angular/core';
import { portfolio } from '../../data/portfolio';
import { Hero } from '../../features/hero/hero';
import { About } from '../../features/about/about';
import { Skills } from '../../features/skills/skills';
import { Projects } from '../../features/projects/projects';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills, Projects],
  templateUrl: './home.html',
})
export class Home {
  protected readonly portfolio = portfolio;
}
