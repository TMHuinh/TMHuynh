import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { profile } from '../../core/profile';
import { Contact } from './contact';

describe('Contact', () => {
  it('renders the contact address, social links and CV action', async () => {
    await TestBed.configureTestingModule({ imports: [Contact], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('p.email-address')?.textContent?.trim()).toBe(profile.email);
    expect(element.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:' + profile.email);
    expect(Array.from(element.querySelectorAll('.contact-links a'), link => link.getAttribute('href'))).toEqual([
      profile.github, profile.linkedin,
    ]);
    expect(element.querySelector('a[download]')?.getAttribute('href')).toBe(profile.resume);
  });
});
