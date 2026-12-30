import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Skills } from './skills';

describe('Skills', () => {
  it('renders all the skill groups', async () => {
    await TestBed.configureTestingModule({ imports: [Skills], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.skills-grid > section')).toHaveLength(8);
    expect(element.textContent).toContain('VSTEP B1');
  });
});
