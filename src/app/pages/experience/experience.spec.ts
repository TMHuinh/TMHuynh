import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { Experience } from './experience';

describe('Experience', () => {
  it('shows the full localized timeline and contact actions', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: DOCUMENT, useValue: document.implementation.createHTMLDocument() }],
    });
    const harness = await RouterTestingHarness.create();

    for (const [path, title, contact] of [
      ['/vi/kinh-nghiem', 'Kinh nghiệm làm việc', '/vi/lien-he'],
      ['/en/experience', 'Work experience', '/en/contact'],
    ] as const) {
      await harness.navigateByUrl(path, Experience);
      const element = harness.routeNativeElement!;
      const copy = TestBed.inject(SiteService).text();

      expect(element.querySelector('h1')?.textContent).toBe(title);
      expect(element.querySelector('.employer a')?.getAttribute('href')).toBe(profile.employerUrl);
      expect(Array.from(element.querySelectorAll('article h3'), heading => heading.textContent)).toEqual([
        'Frontend Developer', 'Frontend Developer Intern',
      ]);
      expect(Array.from(element.querySelectorAll('time'), time => time.getAttribute('datetime'))).toEqual([
        '2026-08', '2026-11', '2026-05', '2026-08',
      ]);
      expect(Array.from(element.querySelectorAll('.work-group'), group => group.querySelectorAll('li').length)).toEqual([
        2, 2, 2, 1, 2, 2, 2, 1,
      ]);
      expect(Array.from(element.querySelectorAll('.role-tools app-tags'), tags =>
        Array.from(tags.querySelectorAll('li'), tag => tag.textContent?.trim()))).toEqual([
        ['Angular', 'TypeScript', 'REST APIs', 'i18n', 'Git', 'Azure DevOps', 'Google Analytics'],
        ['Angular', 'TypeScript', 'HTML', 'CSS/SCSS', 'REST APIs', 'i18n', 'Git', 'Azure DevOps'],
      ]);
      expect(element.textContent).not.toMatch(/SheetJS|Google Apps Script/);
      expect(element.querySelector('.contact-cta p')?.textContent).toBe(copy.ABOUT_PAGE.connect);
      expect(Array.from(element.querySelectorAll('.contact-cta a'), link => link.getAttribute('href'))).toEqual([
        contact, 'mailto:' + profile.email, profile.resume, profile.github, profile.linkedin,
      ]);
      expect(element.querySelector('.contact-cta a[download]')?.getAttribute('href')).toBe(profile.resume);
    }
  });
});
