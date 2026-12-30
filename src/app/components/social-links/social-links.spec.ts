import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SocialLinks } from './social-links';

describe('SocialLinks', () => {
  it('renders GitHub and LinkedIn profile links', async () => {
    await TestBed.configureTestingModule({ imports: [SocialLinks], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(SocialLinks);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('a[href^="https://github.com/"]')?.textContent).toBe('GitHub');
    expect(element.querySelector('a[href^="https://www.linkedin.com/"]')?.textContent).toBe('LinkedIn');
  });
});
