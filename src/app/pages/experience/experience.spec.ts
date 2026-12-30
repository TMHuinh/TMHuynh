import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Experience } from './experience';

describe('Experience', () => {
  it('shows both roles in the career timeline', async () => {
    await TestBed.configureTestingModule({ imports: [Experience], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.timeline-item')).toHaveLength(2);
    expect(element.textContent).toContain('Frontend Developer Intern');
  });
});
