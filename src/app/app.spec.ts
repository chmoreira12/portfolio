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

  it('should link to an existing about section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('a[href="#sobre"]')).toBeTruthy();
    expect(page.querySelector('section#sobre')).toBeTruthy();
  });
});
