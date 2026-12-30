import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Timeline } from './timeline';

describe('Timeline', () => {
  it('keeps technology tags out of compact mode', async () => {
    await TestBed.configureTestingModule({ imports: [Timeline], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Timeline);
    fixture.componentRef.setInput('compact', true);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('h3')).toHaveLength(2);
    expect(element.querySelector('app-tags')).toBeNull();
  });
});
