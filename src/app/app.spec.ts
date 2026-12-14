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
});
