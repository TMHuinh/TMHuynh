import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { About } from './about';

describe('About', () => {
  it('shows the education and scholarship sections', async () => {
    await TestBed.configureTestingModule({ imports: [About], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Đại học Công nghiệp Thành phố Hồ Chí Minh');
    expect(element.textContent).toContain('Học bổng học tập');
  });
});
