import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  it('shows the profile and local CV download', async () => {
    await TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toContain('Huynh');
    expect(element.querySelectorAll('app-project-card')).toHaveLength(2);
    expect(element.querySelector('a[download]')?.getAttribute('href')).toBe('/assets/CV-TruongMinhHuynh.pdf');
    expect(Array.from(element.querySelectorAll('app-timeline h3'), heading => heading.textContent)).toEqual([
      'Frontend Developer', 'Frontend Developer Intern',
    ]);
  });
});
