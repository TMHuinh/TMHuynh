import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { About } from './about';

describe('About', () => {
  it('shows the localized introduction, journey, career direction and contact links', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: DOCUMENT, useValue: document.implementation.createHTMLDocument() }],
    });
    const harness = await RouterTestingHarness.create();

    for (const [path, diagram, database, contact, connection] of [
      ['/vi/gioi-thieu', 'Phát triển ứng dụng Full Stack', 'Cơ sở dữ liệu', '/vi/lien-he', 'Mình luôn sẵn sàng kết nối'],
      ['/en/about', 'Full Stack Development', 'Database', '/en/contact', 'I’m always open to connecting'],
    ] as const) {
      await harness.navigateByUrl(path, About);
      const element = harness.routeNativeElement!;
      const { ABOUT_PAGE: copy, CONTACT_PAGE } = TestBed.inject(SiteService).text();

      expect(Array.from(element.querySelectorAll('h1, h2, h3'), heading => heading.textContent?.trim())).toEqual([
        profile.name, diagram, copy.journey, ...copy.journeyStages, copy.career, CONTACT_PAGE.hello,
      ]);
      expect(element.querySelector('h1 span')?.textContent).toBe('Huynh');
      expect(element.querySelector('.biography img, .bio-location')).toBeNull();
      expect(Array.from(element.querySelectorAll('.stack-layer strong, .stack-layer p'), label => label.textContent?.trim())).toEqual([
        'Frontend', 'Angular · React.js · Vue.js', 'Backend & REST API', 'Node.js · Express.js', database, 'PostgreSQL · MongoDB',
      ]);
      expect(Array.from(element.querySelectorAll('.bio-copy p'), p => p.textContent?.trim())).toEqual(copy.biography);
      expect(Array.from(element.querySelectorAll('.journey-list li p'), p => p.textContent?.trim())).toEqual(copy.journeyCopy);
      expect(Array.from(element.querySelectorAll('.career-copy p'), p => p.textContent?.trim())).toEqual(copy.careerCopy);
      expect(element.querySelector('.career-copy strong')?.textContent).toBe(profile.role);
      expect(element.querySelector('.contact-cta p')?.textContent).toContain(connection);
      expect(Array.from(element.querySelectorAll('.contact-cta a'), link => link.getAttribute('href'))).toEqual([
        contact, 'mailto:' + profile.email, profile.resume, profile.github, profile.linkedin,
      ]);
      expect(element.querySelector('.contact-cta a[download]')?.getAttribute('href')).toBe(profile.resume);
    }
  });
});
