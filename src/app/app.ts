import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { portfolio } from './data/portfolio';

@Component({
  selector: 'app-root',
  imports: [Home, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly whatsappUrl = 'https://wa.me/' + portfolio.contact.whatsapp.number + '?text=' + encodeURIComponent(portfolio.contact.whatsapp.message);
}
