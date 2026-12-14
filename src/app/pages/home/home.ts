import { Component } from '@angular/core';
import { portfolio } from '../../data/portfolio';
import { Hero } from '../../features/hero/hero';
import { About } from '../../features/about/about';

@Component({
  selector: 'app-home',
  imports: [Hero, About],
  templateUrl: './home.html',
})
export class Home {
  protected readonly portfolio = portfolio;
}
