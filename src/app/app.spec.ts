import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { portfolio } from './data/portfolio';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('should create the app', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('should render the professional heading from data', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain(portfolio.profile.name);
  });

  it('should link to existing sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    expect(links.length).toBeGreaterThan(2);
    for (const link of links) {
      expect(page.querySelector(link.getAttribute('href')!)).toBeTruthy();
    }
  });

  it('should toggle the mobile menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const button = page.querySelector<HTMLButtonElement>('.menu-toggle')!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    page.querySelector<HTMLAnchorElement>('#primary-nav a')!.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should switch skill categories and show React as in progress', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('#skills-panel')?.textContent).toContain('Spring Boot');
    const frontend = Array.from(page.querySelectorAll<HTMLButtonElement>('.category')).find(button => button.textContent?.includes('Frontend'))!;
    frontend.click();
    await fixture.whenStable();
    expect(frontend.getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelector('#skills-panel')?.textContent).toContain('React');
    expect(page.querySelector('#skills-panel')?.textContent).toContain('Em aprimoramento');
  });

  it('should render the three personal projects with honest status and local illustrations', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const cards = Array.from(page.querySelectorAll<HTMLElement>('.project-card'));
    expect(cards.length).toBe(3);
    for (const project of portfolio.projects) {
      const card = cards.find(item => item.querySelector('h3')?.textContent === project.name)!;
      expect(card.textContent).toContain(project.status);
      expect(card.querySelector('img')?.getAttribute('src')).toBe(project.image);
      expect(card.querySelector('img')?.getAttribute('alt')).toBe(project.imageAlt);
      expect(card.querySelector('a, button')).toBeNull();
    }
  });

  it('should render professional experience and education from data', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.timeline-item').length).toBe(portfolio.experience.length);
    expect(page.querySelectorAll('.education-item').length).toBe(portfolio.education.length);
    expect(page.querySelector('#experiencia')?.textContent).toContain(portfolio.experience[0].organization);
  });

  it('should identify contact as demonstrative and avoid external actions', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const contact = page.querySelector('#contato')!;
    expect(contact.textContent).toContain('E-mail demonstrativo');
    expect(contact.textContent).toContain(portfolio.contact.email);
    expect(contact.querySelector('a, form, button')).toBeNull();
    expect(page.querySelector('footer a[href="#inicio"]')).toBeTruthy();
  });
});
