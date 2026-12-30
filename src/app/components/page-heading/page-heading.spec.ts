import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageHeading } from './page-heading';

describe('PageHeading', () => {
  it('renders its title and introduction', async () => {
    await TestBed.configureTestingModule({ imports: [PageHeading], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(PageHeading);
    fixture.componentRef.setInput('title', 'Trang thử');
    fixture.componentRef.setInput('description', 'Mô tả trang');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toBe('Trang thử');
    expect(element.querySelector('.lede')?.textContent).toBe('Mô tả trang');
  });
});
