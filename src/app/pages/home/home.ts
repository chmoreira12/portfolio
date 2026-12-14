import { Component } from '@angular/core';
import { portfolio } from '../../data/portfolio';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly portfolio = portfolio;
}
