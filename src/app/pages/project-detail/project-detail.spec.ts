import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  it('renders translated copy for a known slug and a localized 404 for an unknown slug', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: DOCUMENT, useValue: document.implementation.createHTMLDocument() }],
    });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/en/projects/seafood-provenance-system', ProjectDetail);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Seafood Provenance System');
    expect(harness.routeNativeElement?.textContent).toContain('Personal contributions');

    await harness.navigateByUrl('/en/projects/unknown-slug', ProjectDetail);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Page not found');
  });
});
