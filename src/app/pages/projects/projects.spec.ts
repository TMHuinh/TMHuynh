import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Projects } from './projects';

describe('Projects', () => {
  it('links both cards to localized project details', async () => {
    await TestBed.configureTestingModule({ imports: [Projects], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('app-project-card')).toHaveLength(2);
    expect(element.querySelector('a[href="/vi/du-an/seafood-provenance-system"]')).not.toBeNull();
  });
});
