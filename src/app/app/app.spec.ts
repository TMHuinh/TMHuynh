import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('creates the shared layout and skip link', async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('app-header')).not.toBeNull();
    expect(element.querySelector('a[href="#content"]')?.textContent).toContain('Chuyển đến nội dung chính');
    expect(element.querySelector('main#content')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
  });
});
