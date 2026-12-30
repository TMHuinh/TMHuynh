import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Missing } from './missing';

describe('Missing', () => {
  it('shows a localized link back to the home page', async () => {
    await TestBed.configureTestingModule({ imports: [Missing], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Missing);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toContain('Không tìm thấy trang');
    expect(element.querySelector('a[href="/vi"]')).not.toBeNull();
  });
});
