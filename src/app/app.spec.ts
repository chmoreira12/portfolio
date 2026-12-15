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
    expect(page.querySelector('h1')?.textContent).toContain(portfolio.profile.shortName);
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

  it('should expose the approved contact links and only show the resume when configured', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const contact = page.querySelector('#contato')!;
    expect(contact.textContent).not.toContain('E-mail demonstrativo');
    expect(contact.textContent).toContain(portfolio.contact.email);
    expect(contact.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:' + portfolio.contact.email);
    const profiles = Array.from(contact.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'));
    expect(profiles.map(link => link.getAttribute('href'))).toEqual([portfolio.contact.linkedin, portfolio.contact.github]);
    for (const link of profiles) {
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
    }
    const resume = contact.querySelector('a[download]');
    if (portfolio.contact.resume) {
      expect(resume?.getAttribute('href')).toBe(portfolio.contact.resume);
    } else {
      expect(resume).toBeNull();
    }
    expect(page.querySelector('footer a[href="#inicio"]')).toBeTruthy();
  });

  it('should have one main landmark and a single primary heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('main').length).toBe(1);
    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelectorAll('header, footer').length).toBe(2);
    expect(page.querySelector('a[href="#conteudo"]')).toBeTruthy();
    for (const section of page.querySelectorAll('main section')) {
      const label = section.getAttribute('aria-labelledby');
      expect(label).toBeTruthy();
      expect(section.querySelector('#' + label)).toBeTruthy();
    }
  });

  it('should have unique ids and only approved contact destinations', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const ids = Array.from(page.querySelectorAll('[id]'), item => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of page.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href')!;
      if (href.startsWith('#')) {
        expect(href).toMatch(/^#[a-z-]+$/);
      } else {
        if (link.classList.contains('whatsapp-float')) {
          expect(href).toBe('https://wa.me/' + portfolio.contact.whatsapp.number + '?text=' + encodeURIComponent(portfolio.contact.whatsapp.message));
        } else {
          expect(link.closest('#contato')).toBeTruthy();
          expect(['mailto:' + portfolio.contact.email, portfolio.contact.linkedin, portfolio.contact.github, portfolio.contact.resume].filter(Boolean)).toContain(href);
        }
      }
    }
    for (const image of page.querySelectorAll('img')) {
      expect(image.getAttribute('src')).toMatch(/^images\//);
      expect(image.hasAttribute('alt')).toBe(true);
      if (!image.classList.contains('skill-icon') && !image.classList.contains('github-icon')) expect(image.getAttribute('alt')).toBeTruthy();
      expect(image.getAttribute('width')).toBeTruthy();
      expect(image.getAttribute('height')).toBeTruthy();
    }
  });

  it('should close the mobile menu with Escape', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const button = page.querySelector<HTMLButtonElement>('.menu-toggle')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should expose every skill category through its selection control', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(page.querySelectorAll<HTMLButtonElement>('.category'));
    expect(buttons.length).toBe(portfolio.skills.length);
    for (const category of portfolio.skills) {
      const button = buttons.find(item => item.textContent?.includes(category.label))!;
      button.click();
      await fixture.whenStable();
      expect(button.getAttribute('aria-pressed')).toBe('true');
      expect(page.querySelectorAll('.category[aria-pressed="true"]').length).toBe(1);
      const panel = page.querySelector('#skills-panel')!;
      expect(panel.querySelector('h4')?.textContent).toBe(category.label);
      for (const skill of category.skills) {
        expect(panel.textContent).toContain(skill.name);
      }
    }
  });

  it('should use the CH Moreira brand and the concise hero name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.monogram')?.textContent?.trim()).toBe('CH.');
    expect(page.querySelector('.brand-name')?.textContent?.trim()).toBe('Moreira');
    expect(page.querySelector('.wordmark')?.getAttribute('aria-label')).toBe(portfolio.profile.name + ', início');
    expect(page.querySelector('#hero-title')?.textContent?.trim()).toBe('Carlos Henrique.');
  });

  it('should apply decorative lift to individual skill and education items without fake actions', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.education-item.lift-surface').length).toBe(portfolio.education.length);
    expect(page.querySelectorAll('.skill-list li.lift-surface').length).toBe(portfolio.skills[0].skills.length);
    for (const item of page.querySelectorAll('.lift-surface')) {
      expect(item.hasAttribute('tabindex')).toBe(false);
      expect(item.querySelector('a, button')).toBeNull();
    }
  });

  it('should combine the exact professional description and all skills directly after the hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const sections = Array.from(page.querySelectorAll('main section'));
    expect(sections.map(section => section.id)).toEqual(['inicio', 'sobre', 'projetos', 'experiencia', 'contato']);
    const about = page.querySelector('#sobre')!;
    expect(about.querySelector('.about-description')?.textContent?.trim()).toBe(portfolio.profile.about);
    expect(about.querySelector('#habilidades')).toBeTruthy();
    expect(page.querySelector('nav a[href="#habilidades"]')).toBeNull();
  });

  it('should use local decorative technology images in each category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(page.querySelectorAll<HTMLButtonElement>('.category'));
    for (const category of portfolio.skills) {
      buttons.find(button => button.textContent?.includes(category.label))!.click();
      await fixture.whenStable();
      const cards = Array.from(page.querySelectorAll('.skill-card'));
      expect(cards.length).toBe(category.skills.length);
      category.skills.forEach((skill, index) => {
        expect(cards[index].querySelector('.skill-name')?.textContent?.trim()).toBe(skill.name);
        const image = cards[index].querySelector('img')!;
        expect(image.getAttribute('src')).toBe(skill.icon);
        expect(image.getAttribute('alt')).toBe('');
      });
    }
  });

  it('should expose an accessible floating WhatsApp link with the approved number and message', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const link = page.querySelector<HTMLAnchorElement>('.whatsapp-float')!;
    const url = new URL(link.getAttribute('href')!);
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/' + portfolio.contact.whatsapp.number);
    expect(url.searchParams.get('text')).toBe(portfolio.contact.whatsapp.message);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    expect(link.getAttribute('rel')).toContain('noreferrer');
    expect(link.getAttribute('aria-label')).toContain('WhatsApp');
  });

  it('should show the Security category immediately after Architecture and group its skills', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(page.querySelectorAll<HTMLButtonElement>('.category'));
    const architecture = buttons.findIndex(button => button.textContent?.includes('Arquitetura'));
    const security = buttons.findIndex(button => button.textContent?.includes('Segurança'));
    expect(architecture).toBeGreaterThanOrEqual(0);
    expect(security).toBe(architecture + 1);
    buttons[security].click();
    await fixture.whenStable();
    expect(buttons[security].getAttribute('aria-pressed')).toBe('true');
    const panel = page.querySelector('#skills-panel')!;
    for (const skill of ['Spring Security', 'JWT', 'Autenticação', 'Controle de acesso']) {
      expect(panel.textContent).toContain(skill);
    }
  });

  it('uses the Bruno-style full width portrait hero and dark projects panel', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('#inicio.hero.with-photo .hero-photo img')?.getAttribute('src')).toBe(portfolio.profile.portrait);
    expect(page.querySelector('#inicio .hero-inner .hero-copy')).toBeTruthy();
    expect(page.querySelector('#projetos.about-panel .project-grid')).toBeTruthy();
    expect(page.querySelectorAll('#projetos.about-panel .project-card').length).toBe(portfolio.projects.length);
    const skills = page.querySelector('#sobre .skills-layout')!;
    expect(skills.firstElementChild?.classList.contains('category-list')).toBe(true);
    expect(skills.lastElementChild?.id).toBe('skills-panel');
  });

  it('updates the local card illumination coordinates on pointer movement', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const card = page.querySelector<HTMLElement>('.skill-card.glow-card')!;
    const rect = card.getBoundingClientRect();
    const event = new MouseEvent('pointermove', { bubbles: true, clientX: 24, clientY: 30 });
    Object.defineProperty(event, 'pointerType', { value: 'mouse' });
    card.dispatchEvent(event);
    expect(card.style.getPropertyValue('--spot-x')).toBe((24 - rect.left) + 'px');
    expect(card.style.getPropertyValue('--spot-y')).toBe((30 - rect.top) + 'px');
  });

  it('renders the compact professional profile and navigates the technology carousel', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('#about-title')?.textContent?.trim()).toBe('Perfil profissional');
    const track = page.querySelector<HTMLUListElement>('#skill-track')!;
    const previous = page.querySelector<HTMLButtonElement>('.carousel-arrow.previous')!;
    const next = page.querySelector<HTMLButtonElement>('.carousel-arrow.next')!;
    expect(track.parentElement?.classList.contains('skill-carousel')).toBe(true);
    Object.defineProperties(track, {
      clientWidth: { configurable: true, value: 300 },
      scrollWidth: { configurable: true, value: 900 },
      scrollTo: { configurable: true, value: (options: ScrollToOptions) => {
        track.scrollLeft = options.left ?? 0;
        track.dispatchEvent(new Event('scroll'));
      }},
    });
    Object.defineProperty(track.children[0], 'offsetLeft', { configurable: true, value: 0 });
    Object.defineProperty(track.children[1], 'offsetLeft', { configurable: true, value: 150 });
    track.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(previous.disabled).toBe(true);
    expect(next.disabled).toBe(false);
    next.click();
    await fixture.whenStable();
    expect(track.scrollLeft).toBe(150);
    expect(previous.disabled).toBe(false);
    previous.click();
    await fixture.whenStable();
    expect(track.scrollLeft).toBe(0);
    expect(previous.disabled).toBe(true);
    track.scrollLeft = 600;
    track.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(next.disabled).toBe(true);
    const frontend = Array.from(page.querySelectorAll<HTMLButtonElement>('.category')).find(button => button.textContent?.includes('Frontend'))!;
    frontend.click();
    await fixture.whenStable();
    expect(page.querySelector<HTMLUListElement>('#skill-track')?.scrollLeft).toBe(0);
    expect(page.querySelector('#skill-track')?.textContent).toContain('React');
    expect(previous.disabled).toBe(true);
  });
});
