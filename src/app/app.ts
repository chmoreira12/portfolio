import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Navbar } from './layout/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Home, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
