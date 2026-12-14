import { Component, signal } from '@angular/core';
import { LucideMenu, LucideX } from '@lucide/angular';
import { portfolio } from '../../data/portfolio';

@Component({
  selector: 'app-navbar',
  imports: [LucideMenu, LucideX],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  protected readonly name = portfolio.profile.shortName;
  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Contato', href: '#contato' },
  ];

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
