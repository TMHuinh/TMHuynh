import { TestBed } from '@angular/core/testing';
import { Tags } from './tags';

describe('Tags', () => {
  it('renders the label and the supplied tags', async () => {
    await TestBed.configureTestingModule({ imports: [Tags] }).compileComponents();
    const fixture = TestBed.createComponent(Tags);
    fixture.componentRef.setInput('tags', ['Angular', 'TypeScript']);
    fixture.componentRef.setInput('label', 'Công nghệ');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('ul')?.getAttribute('aria-label')).toBe('Công nghệ');
    expect(Array.from(element.querySelectorAll('li'), li => li.textContent?.trim())).toEqual(['Angular', 'TypeScript']);
  });
});
