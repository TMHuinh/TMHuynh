import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Timeline } from './timeline';

describe('Timeline', () => {
  it('shows role headings and technology tags on the home page', async () => {
    await TestBed.configureTestingModule({ imports: [Timeline], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Timeline);
    fixture.componentRef.setInput('headingLevel', 3);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('h3')).toHaveLength(2);
    expect(element.querySelectorAll('app-tags')).toHaveLength(2);
  });
});
