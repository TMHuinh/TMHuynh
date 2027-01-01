import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';

describe('Header', () => {
  it('opens the mobile menu and supports Escape', async () => {
    await TestBed.configureTestingModule({ imports: [Header], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    const menu = element.querySelector<HTMLButtonElement>('button[aria-controls="site-navigation"]')!;
    expect(menu.getAttribute('aria-expanded')).toBe('false');
    menu.click();
    await fixture.whenStable();
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(menu.getAttribute('aria-expanded')).toBe('false');
  });
});
