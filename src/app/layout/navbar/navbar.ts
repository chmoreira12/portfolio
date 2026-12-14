import { Component, ElementRef, signal, viewChild } from '@angular/core';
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
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');
  protected readonly links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Contato', href: '#contato' },
  ];

  protected onEscape(event: Event): void {
    if (!this.menuOpen()) return;
    event.preventDefault();
    this.closeMenu();
    this.menuButton()?.nativeElement.focus();
  }

  protected navigate(event: MouseEvent): void {
    if (!this.menuOpen()) return;
    this.closeMenu();
    const link = event.currentTarget as HTMLAnchorElement;
    const target = link.ownerDocument.getElementById(link.hash.slice(1));
    target?.focus({ preventScroll: true });
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
