import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contact } from './contact';

describe('Contact', () => {
  it('renders the mail link and CV action', async () => {
    await TestBed.configureTestingModule({ imports: [Contact], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(element.querySelector('a[download]')).not.toBeNull();
  });
});
