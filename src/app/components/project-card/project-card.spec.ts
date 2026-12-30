import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { projects } from '../../core/projects';
import { ProjectCard } from './project-card';

describe('ProjectCard', () => {
  it('renders the project, heading level, and detail link', async () => {
    await TestBed.configureTestingModule({ imports: [ProjectCard], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', projects[0]);
    fixture.componentRef.setInput('headingLevel', 3);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h3')?.textContent).toContain('Seafood Provenance System');
    expect(element.querySelector('a[href="/vi/du-an/seafood-provenance-system"]')).not.toBeNull();
  });
});
