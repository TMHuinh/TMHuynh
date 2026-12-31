import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContactCta } from './contact-cta';

describe('ContactCta', () => {
  it('links to the localized contact page', async () => {
    await TestBed.configureTestingModule({ imports: [ContactCta], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(ContactCta);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('a[href="/vi/lien-he"]')?.textContent?.trim()).toBe('Liên hệ với Huynh');
  });
});
