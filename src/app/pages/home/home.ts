import { Component } from '@angular/core';
import { portfolio } from '../../data/portfolio';
import { Hero } from '../../features/hero/hero';
import { About } from '../../features/about/about';
import { Skills } from '../../features/skills/skills';
import { Projects } from '../../features/projects/projects';
import { Experience } from '../../features/experience/experience';
import { Contact } from '../../features/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills, Projects, Experience, Contact],
  templateUrl: './home.html',
})
export class Home {
  protected readonly portfolio = portfolio;
}
