import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  it('renders the localized contact link and public profiles', async () => {
    await TestBed.configureTestingModule({ imports: [Footer], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('a[href="/vi/lien-he"]')).not.toBeNull();
    expect(element.querySelector('a[href^="https://github.com/"]')).not.toBeNull();
    expect(element.querySelector('a[href^="https://www.linkedin.com/"]')).not.toBeNull();
  });
});
