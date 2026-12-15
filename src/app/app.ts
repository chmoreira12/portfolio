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
  host: { '(pointermove)': 'illuminate($event)' },
})
export class App {
  protected illuminate(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
    const card = event.target.closest<HTMLElement>('.glow-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
    card.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
  }

  protected readonly whatsappUrl = 'https://wa.me/' + portfolio.contact.whatsapp.number + '?text=' + encodeURIComponent(portfolio.contact.whatsapp.message);
}
